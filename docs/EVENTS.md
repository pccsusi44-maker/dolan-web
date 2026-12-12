# RANCANGAN REALTIME EVENTS DOLAN

## 1. Status dokumen

Dokumen ini adalah rancangan komunikasi realtime antara dashboard guru, smartboard, dan aplikasi siswa. Event di bawah **belum diimplementasikan dan belum diuji dengan Socket.IO**. Dokumen ini menjadi acuan saat tahap realtime dikerjakan.

## 2. Daftar event yang direncanakan

| Nama event | Arah komunikasi | Fungsi |
|---|---|---|
| `gabung-room` | Client → Server | Pengguna meminta bergabung ke ruang permainan |
| `siswa-gabung` | Server → Client | Memberitahukan siswa yang bergabung |
| `mulai-game` | Client → Server | Guru memulai permainan |
| `game-dimulai` | Server → Client | Memberitahukan permainan dimulai |
| `tampil-soal` | Server → Client | Mengirim soal aktif tanpa kunci jawaban |
| `kirim-jawaban` | Client → Server | Siswa mengirim jawaban |
| `hasil-jawaban` | Server → Client | Mengirim hasil pemeriksaan jawaban |
| `update-skor` | Server → Client | Memperbarui skor siswa/tim |
| `selesai-game` | Client → Server | Guru mengakhiri permainan |
| `game-selesai` | Server → Client | Memberitahukan permainan berakhir |

## 3. Alur komunikasi yang direncanakan

1. Guru membuat sesi melalui REST API.
2. Siswa bergabung menggunakan kode room.
3. Guru memulai permainan dari dashboard.
4. Server mengirim soal ke peserta sesi dan smartboard.
5. Siswa mengirim jawaban.
6. Server memeriksa jawaban dan memperbarui skor.
7. Guru mengakhiri permainan.
8. Hasil akhir ditampilkan.

## 4. Catatan implementasi

Saat Socket.IO mulai diterapkan, setiap event harus memvalidasi identitas dan hak akses pengguna, memeriksa keanggotaan pada sesi, serta tidak pernah mengirimkan `is_kunci` kepada client siswa. Penyimpanan skor dan jawaban harus tetap konsisten dengan tabel `jawaban`, `peserta_sesi`, dan `petak_sawah`.
