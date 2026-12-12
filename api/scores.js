// Sinkronisasi skor per-pengguna tanpa login.
// Tiap pengguna disimpan sebagai file blob sendiri: scores/<userId>.json
// { nama, attempts: [...], olahraga: {...}, updatedAt }
// supaya sync antar-perangkat tidak saling menimpa.
// GET  /api/scores -> { users: { "<userId>": {...} } } (untuk dibaca dev)
// POST /api/scores { userId, nama, attempts, olahraga } -> merge milik user itu
const { put, list } = require("@vercel/blob");

async function readBlob(pathname) {
  try {
    const { blobs } = await list({ prefix: pathname, limit: 1 });
    const found = blobs.find((b) => b.pathname === pathname);
    if (!found) return null;
    const r = await fetch(found.url + "?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    return await r.json();
  } catch (e) {
    return null;
  }
}

async function readUser(userId) {
  const own = await readBlob("scores/" + userId + ".json");
  if (own && typeof own === "object") return own;
  const legacy = await readBlob("scores.json");
  if (legacy && legacy.users && legacy.users[userId]) return legacy.users[userId];
  return { nama: null, attempts: [], olahraga: null };
}

function attemptKey(a) {
  return [a.tanggal || a.setId || "", a.sid || a.mapel || "", a.ts || 0, a.skor].join("|");
}

function cleanAttempt(a, userId, nama) {
  if (!a || typeof a !== "object" || typeof a.skor !== "number") return null;
  return {
    userId: userId,
    nama: nama || a.nama || null,
    tanggal: typeof a.tanggal === "string" ? a.tanggal.slice(0, 10) : null,
    setId: typeof a.setId === "string" ? a.setId.slice(0, 40) : null,
    mapel: typeof a.mapel === "string" ? a.mapel.slice(0, 40) : null,
    sid: typeof a.sid === "string" ? a.sid.slice(0, 20) : null,
    skor: a.skor,
    total: typeof a.total === "number" ? a.total : 20,
    lulus: !!a.lulus,
    waktu: typeof a.waktu === "string" ? a.waktu.slice(0, 40) : null,
    ts: typeof a.ts === "number" ? a.ts : 0,
    percobaan: typeof a.percobaan === "number" ? a.percobaan : null,
    dihitung: typeof a.dihitung === "boolean" ? a.dihitung : null,
    durasiDetik: typeof a.durasiDetik === "number" && isFinite(a.durasiDetik)
      ? Math.max(0, Math.min(86400, Math.round(a.durasiDetik))) : null,
  };
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    const users = {};
    const legacy = await readBlob("scores.json");
    if (legacy && legacy.users) Object.assign(users, legacy.users);
    let cursor;
    do {
      const page = await list({ prefix: "scores/", limit: 100, cursor: cursor });
      for (const b of page.blobs) {
        const m = /^scores\/(u-[a-z0-9-]+)\.json$/.exec(b.pathname);
        if (!m) continue;
        try {
          const r = await fetch(b.url + "?t=" + Date.now(), { cache: "no-store" });
          if (r.ok) users[m[1]] = await r.json();
        } catch (e) { /* lewati */ }
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return res.status(200).json({ users: users });
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method not allowed" });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "invalid body" });
  }
  const userId = String(body.userId || "");
  if (!/^u-[a-z0-9-]{4,40}$/.test(userId)) {
    return res.status(400).json({ error: "invalid userId" });
  }
  const nama = typeof body.nama === "string" && body.nama.trim()
    ? body.nama.trim().slice(0, 40) : null;

  const user = await readUser(userId);
  if (nama) user.nama = nama;
  if (!Array.isArray(user.attempts)) user.attempts = [];

  if (Array.isArray(body.attempts)) {
    const map = {};
    user.attempts.forEach((a) => { map[attemptKey(a)] = a; });
    body.attempts.slice(0, 1000).forEach((raw) => {
      const a = cleanAttempt(raw, userId, user.nama);
      if (a) map[attemptKey(a)] = a;
    });
    user.attempts = Object.keys(map).map((k) => map[k])
      .sort((x, y) => (x.ts || 0) - (y.ts || 0)).slice(-1000);
  }

  if (body.olahraga && typeof body.olahraga === "object") {
    const prev = user.olahraga || { level: 1, counts: {}, done: {} };
    const inc = body.olahraga;
    const done = Object.assign({}, prev.done || {});
    Object.keys(inc.done || {}).slice(0, 500).forEach((k) => {
      if (/^wo-done-L[1-5]-/.test(k)) done[k] = 1;
    });
    const counts = {};
    for (let l = 1; l <= 5; l++) {
      const a = (prev.counts && prev.counts["L" + l]) || 0;
      const b = (inc.counts && inc.counts["L" + l]) || 0;
      counts["L" + l] = Math.max(a, b);
    }
    user.olahraga = {
      level: typeof inc.level === "number" ? inc.level : prev.level || 1,
      counts: counts,
      done: done,
    };
  }

  user.updatedAt = new Date().toISOString();
  await put("scores/" + userId + ".json", JSON.stringify(user), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
  return res.status(200).json({ ok: true, userId: userId, attempts: user.attempts.length });
};
