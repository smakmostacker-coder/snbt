# Tangga kesulitan Kuis SNBT

Target akhir: setingkat atau di atas soal asli UTBK (bank soal di bank-soal-links.md).
Mulai 2026-12-12 di Level 1. Naik level hanya kalau user lulus 19/20 di mayoritas mapel
beberapa hari berturut-turut di level itu; kalau skor jeblok, turun/stay. Jangan lompat level.

- L1 Fondasi (sekarang): konsep dasar satu langkah, materi dari nol, bacaan pendek.
- L2 Fondasi+: dua langkah, jebakan ringan, bacaan sedang, mulai soal cerita.
- L3 Menengah: gaya fundamental bank soal, multi-langkah, data/tabel/grafik sederhana.
- L4 Menengah+: mendekati soal asli, bacaan panjang, inferensi, kecukupan data.
- L5 UTBK: setingkat soal asli 2023-2026, tekanan waktu disarankan.
- L6 Di atas UTBK: variasi lebih sulit dari soal asli.

Catat level aktif dan skor terakhir user di file ini setiap ada info baru.
Level aktif: L1 (2026-12-12)

## Aturan materi (user, 2026-12-12)
Materi per mapel JANGAN diganti sampai user lulus minimal 2-3x (19/20) di materi itu.
Soal diganti baru tiap hari, materi tetap sama. Baru setelah 2-3x lulus, materi naik ke topik berikutnya.
Skor hanya ada di HP user; tanpa laporan skor, anggap belum lulus dan materi tetap.

## Aturan soal (user, 2026-12-12)
Bank soal per mapel dibuat 2x lipat (40 soal), yang keluar 20 soal dipilih random tiap percobaan,
jadi kuis bisa diulang tanpa soal yang sama persis. Skor percobaan pertama yang dihitung untuk syarat lulus materi.

## Skor online (2026-12-12)
Skor sekarang tersinkron online per-pengguna tanpa login: tiap browser dapat ID acak
(localStorage kuis-user-id) + nama opsional sekali isi di Beranda. Client POST ke
/api/scores tiap submit / halaman dibuka / checklist olahraga berubah; server
(api/scores.js, Vercel Blob store kuis-snbt-scores) menyimpan per pengguna di
scores/<userId>.json. Baca semua skor: GET https://kuis-snbt.vercel.app/api/scores
-> {users:{<id>:{nama,attempts:[{tanggal,mapel,skor,total,lulus,waktu,percobaan,dihitung}],olahraga}}}.
Catatan: bucket kvdb.io yang disiapkan TIDAK dipakai karena akunnya belum terverifikasi
email (POST 403), jadi diganti Vercel Blob. Ada entri tes u-verify0001 (abaikan).
Blob punya delay propagasi beberapa detik; client mengirim ulang full history tiap
sync sehingga data yang sempat ketimpa akan pulih sendiri.

## Bank soal 40 (2026-12-12)
Tiap mapel banknya 40 soal (materi sama), yang keluar 20 acak tiap percobaan,
urutan opsi diacak, soal bacaan dipilih per kelompok bacaan. Bisa diulang (tombol
Ulangi Mapel Ini) dan dapat acakan baru. Percobaan ditandai nomornya; percobaan
PERTAMA per mapel per hari yang dihitung syarat lulus (field dihitung=true).
Set harian berikutnya: buat juga pool 40/mapel dengan materi yang sama sampai
syarat 2-3x lulus (percobaan pertama) terpenuhi.
