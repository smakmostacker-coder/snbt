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

Syarat ganti materi (final, user 2026-12-12): 2x perfect 20 berturut-turut (percobaan pertama tiap hari) = lulus materi.
Kalau ada 19, harus 3x lulus (>=19). Contoh: 20 lalu 20 = selesai; 20 lalu 19 = belum, butuh 1x lulus lagi.

## Set 2026-12-13
Skor percobaan pertama MONK 2026-12-12: PU 18, PK 16, PM 15, BI 20, PPU 20, PBM 18, Literasi Inggris 20.
Belum ada mapel yang memenuhi syarat selesai materi (2x perfect 20 berturut-turut, atau 3x lulus bila ada 19),
jadi materi semua mapel dipertahankan sama, soal pool 40/mapel diganti baru untuk set Minggu 13 Des 2026.
BI/PPU/Inggris punya modal 1x perfect 20; satu perfect 20 lagi pada percobaan pertama berikutnya = materi naik.
Level tetap L1.

## Trik cepat (user, 2026-12-13)
Pembahasan tiap soal WAJIB ada field `trik`: cara cepat 1-2 kalimat spesifik per soal/tipe
(mis. faktorisasi kuadrat: cari dua angka kali=belakang, tambah=tengah), ditampilkan di
halaman review/pembahasan dengan label "⚡ Trik cepat:" (soal benar maupun salah).
Set 13 Des 2026 sudah dilengkapi trik untuk 280 soal (40x7 mapel); set berikutnya wajib sama.

## Pengecoh menjebak (user, 2026-12-14)
Opsi pengecoh WAJIB masuk akal dan sekelas dengan jawaban benar, tidak boleh ketebak
atau tidak nyambung (contoh keluhan user: lawan kata "kuat" opsinya "lemah, senang, cermat").
Sinonim/antonim: sinonim dekat, antonim parsial, kata mirip bunyi/ejaan, kata sekelas makna.
Hitungan: hasil salah hitung yang umum (lupa satu langkah, salah tanda/urutan operasi,
berhenti di langkah tengah, selisih kecil dari jawaban). Bacaan: detail teks yang benar tapi
bukan yang ditanyakan, sebab-akibat tertukar, rujukan ke kata lain di teks.
PBM: varian ejaan/kata baku yang salahnya halus. Tetap tepat satu jawaban benar yang jelas;
panjang/format opsi sekelas, jawaban benar jangan menonjol. Aturan ini juga sudah masuk
instruksi cron kuis-snbt-daily. Set 14 Des 2026 pengecohnya diperbaiki retroaktif (280 soal,
soal/jawaban benar/materi tidak berubah).

## Set 2026-12-14
Skor percobaan pertama MONK 2026-12-13: PU 15, PM 17, BI 20, PPU 19, PBM 17, Literasi Inggris 20 (PK belum dikerjakan).
BI: 20 (12 Des) lalu 20 (13 Des) = 2x perfect berturut-turut, materi SELESAI dan naik: kalimat utama/penjelas, kata rujukan, sebab-akibat dalam teks.
Literasi Inggris: 20 lalu 20 = materi SELESAI dan naik: pronoun reference (he/she/it/they), sequence words (first/then/finally), because/so.
PPU: 20 lalu 19 = belum selesai (ada 19), butuh 1x lulus lagi (>=19) untuk naik; materi dipertahankan.
PU/PK/PM/PBM belum lulus, materi dipertahankan. Soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal.
Level tetap L1.

## Set 2026-12-15
Skor percobaan pertama MONK 2026-12-14: BI 20, PPU 19, Literasi Inggris 20 (PU/PK/PM/PBM belum dikerjakan hari itu).
PPU: 20 (12 Des) lalu 19 (13 Des) lalu 19 (14 Des) = 3x lulus dengan 19 di rangkaian, materi SELESAI dan naik: makna kata dalam konteks/polisemi, denotasi-konotasi, kata umum-khusus, sinonim bernuansa, antonim bertingkat/berpasangan.
BI: 20 pada materi baru (14 Des), modal 1x perfect; satu perfect 20 lagi berturut-turut = materi naik, kalau 19 butuh total 3x lulus. Materi dipertahankan.
Literasi Inggris: sama, 20 pada materi baru, materi dipertahankan.
PU/PK/PM/PBM belum lulus/belum dikerjakan, materi dipertahankan. Soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas.
Level tetap L1.

## Perubahan subtes SNBT 2027 (diumumkan 2026-12-15)
Literasi dalam Bahasa Indonesia (LBI/BI) DIGANTI menjadi **Literasi Ilmu Pengetahuan**
(30 soal di ujian aslinya; konteks bacaan Saintek + Soshum, bukan bacaan personal).
User menyebutnya "literasi pengetahuan umum", nama resmi menurut laporan: Literasi Ilmu Pengetahuan.
Di Kuis SNBT label tampilannya sudah diganti jadi "Literasi Ilmu Pengetahuan" (2026-12-15),
TAPI id internal subjek tetap `bi` dan kunci progress tetap `<setId>:bi`, jadi skor/riwayat lama
tetap nyambung. Catatan sinkronisasi: attempt lama tercatat mapel="BI", attempt baru
mapel="Literasi Ilmu Pengetahuan", sid selalu "bi" — baca skor pakai sid, jangan cuma nama mapel.
Materi & soal ke depan untuk subjek ini: konteks bacaan Saintek + Soshum (sains/teknologi dan
sosial-humaniora), tetap level pemula L1 dari nol, aturan sama: pool 40 soal, 20 keluar acak
tiap percobaan, lulus 19/20, trik cepat wajib di tiap pembahasan, pengecoh menjebak sekelas.
State progres tidak direset: materi BI yang sedang jalan sudah naik setelah 20+20 (12-13 Des),
skor 20 lagi pada 14 Des = modal 1x perfect di materi ini; satu perfect 20 lagi berturut-turut
= materi selesai/naik, kalau ada 19 butuh total 3x lulus. Set 15 Des 2026 tidak diganti soalnya,
hanya labelnya; penyesuaian konteks Saintek/Soshum berlaku mulai set harian berikutnya.

## Set 2026-12-16
Skor percobaan pertama MONK terakhir masih 2026-12-14: BI/Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15 saat set 16 Des dibuat (cek /api/scores 2026-12-16 pagi), dan PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas.
Literasi Ilmu Pengetahuan mulai konteks bacaan Saintek + Soshum (fotosintesis, siklus air, mangrove, vaksin, inflasi, jalur rempah, urbanisasi, panel surya) dengan keterampilan yang sama (kalimat utama, rujukan, sebab-akibat, simpulan, makna kata konteks); progres tidak di-reset (modal 1x perfect 20 dari 14 Des).
PPU materi baru (polisemi/denotasi-konotasi/kata umum-khusus/sinonim bernuansa/antonim bertingkat) dipertahankan karena belum ada percobaan 15 Des. Level tetap L1.

## Set 2026-12-17
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15 maupun 2026-12-16 saat set 17 Des dibuat (cek /api/scores 2026-12-17 pagi), PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (gerhana, tanah longsor, bakteri baik, gempa, koperasi, bahasa daerah, migrasi burung, perpustakaan digital); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan). Level tetap L1.

## Set 2026-12-18
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15, 16, maupun 17 saat set 18 Des dibuat (cek /api/scores 2026-12-18 pagi), PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (lebah penyerbuk, bendungan, terumbu karang, cuaca vs iklim, pasar malam UMKM, gotong royong, museum, bank sampah); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan). Level tetap L1.

## Set 2026-12-19
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15, 16, 17, maupun 18 saat set 19 Des dibuat (cek /api/scores 2026-12-19 pagi), PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (gunung berapi, air tanah, antibiotik, listrik tenaga angin, perpustakaan desa, festival budaya, transportasi umum, petani garam); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan). Level tetap L1.

## Set 2026-12-20
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15, 16, 17, 18, maupun 19 saat set 20 Des dibuat (cek /api/scores 2026-12-20 pagi), PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (pasang surut, rantai makanan sawah, daur ulang plastik, bangunan tahan gempa, koperasi simpan pinjam, migrasi desa-kota, cagar budaya, posyandu); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan). Level tetap L1.

## Set 2026-12-21
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan pada set 2026-12-15, 16, 17, 18, 19, maupun 20 saat set 21 Des dibuat (cek /api/scores 2026-12-21 pagi), PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (siklus batuan, radar cuaca, biogas, tambak garam, arsip sejarah, pasar tradisional, bahasa isyarat, perpustakaan keliling); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan). Level tetap L1.

## Set 2026-12-22
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan MONK pada set 2026-12-15 s.d. 21 saat set 22 Des dibuat (cek /api/scores 2026-12-22 pagi). Ada satu percobaan anonim (tanpa nama) PU 12 pada set 2026-12-21, tidak lulus. PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (fotosintesis, gempa/sesar, mangrove, panel surya, koperasi, bank sampah, urbanisasi, posyandu); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan MONK). Level tetap L1.

## Set 2026-12-23
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan MONK pada set 2026-12-15 s.d. 22 saat set 23 Des dibuat (cek /api/scores 2026-12-23 pagi). Percobaan anonim PU 11 pada set 2026-12-22, tidak lulus. PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal, pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (terumbu karang, siklus nitrogen, vaksinasi, energi geotermal, arsip digital, pasar tradisional, sensus penduduk, cagar alam); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan MONK). Level tetap L1.

## Set 2026-12-24
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan MONK pada set 2026-12-15 s.d. 23 saat set 24 Des dibuat (cek /api/scores 2026-12-24 pagi). Percobaan anonim terakhir PU 11 pada set 2026-12-22, tidak lulus. PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal (tanpa prefix dobel), pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (fotosintesis, gerhana bulan, air tanah, listrik tenaga air, koperasi sekolah, bahasa daerah, museum kota, gotong royong); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan MONK). Level tetap L1.

## Set 2026-12-25
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan MONK pada set 2026-12-15 s.d. 24 saat set 25 Des dibuat (cek /api/scores 2026-12-25 pagi). Percobaan anonim terakhir PU 11 pada set 2026-12-22, tidak lulus. PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal (tanpa prefix dobel), pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (lebah penyerbuk, bendungan irigasi, daur ulang aluminium, gunung api, pasar tradisional, sensus penduduk, perpustakaan desa, transportasi umum); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan MONK). Level tetap L1.

## Set 2026-12-26
Skor percobaan pertama MONK terakhir masih 2026-12-14: Literasi Ilmu Pengetahuan 20, PPU 19, Literasi Inggris 20; belum ada percobaan MONK pada set 2026-12-15 s.d. 25 saat set 26 Des dibuat (cek /api/scores 2026-12-26 pagi). Percobaan anonim terakhir PU 11 pada set 2026-12-22, tidak lulus. PU/PK/PM/PBM belum lulus.
Semua materi dipertahankan, soal pool 40/mapel diganti baru semua, trik cepat wajib di 280 soal (tanpa prefix dobel), pengecoh menjebak sekelas, distribusi jawaban 8 per huruf per mapel.
Literasi Ilmu Pengetahuan tetap konteks Saintek + Soshum (fotosintesis, pasang surut, fermentasi yogurt, panel surya, koperasi sekolah, bahasa daerah, menabung, hoaks); progres tidak di-reset (modal 1x perfect 20 dari 14 Des; Inggris juga modal 1x perfect; PPU materi baru belum ada percobaan MONK). Level tetap L1.
