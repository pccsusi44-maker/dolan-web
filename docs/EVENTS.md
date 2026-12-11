
# DOKUMENTASI REALTIME EVENTS DOLAN

## 1. Deskripsi

Realtime Events merupakan komunikasi langsung antara guru, smartboard, dan siswa ketika permainan berlangsung.

DOLAN menggunakan Socket.IO untuk mendukung komunikasi realtime sehingga informasi permainan dapat diterima oleh pengguna tanpa harus memuat ulang halaman.

## 2. Daftar Event

| Nama Event | Arah Komunikasi | Fungsi |
|---|---|---|
| gabung-room | Client ke Server | Pengguna bergabung ke ruang permainan |
| siswa-gabung | Server ke Client | Memberitahukan siswa yang bergabung |
| mulai-game | Client ke Server | Guru memulai permainan |
| game-dimulai | Server ke Client | Memberitahukan permainan telah dimulai |
| tampil-soal | Server ke Client | Menampilkan soal pada smartboard dan siswa |
| kirim-jawaban | Client ke Server | Siswa mengirimkan jawaban |
| hasil-jawaban | Server ke Client | Mengirimkan hasil pemeriksaan jawaban |
| update-skor | Server ke Client | Memperbarui skor permainan |
| selesai-game | Client ke Server | Guru mengakhiri permainan |
| game-selesai | Server ke Client | Memberitahukan permainan telah selesai |

## 3. Penjelasan Event

### 3.1 gabung-room
Digunakan ketika siswa atau smartboard bergabung ke ruang permainan menggunakan kode room.

### 3.2 siswa-gabung
Digunakan untuk memberitahukan bahwa terdapat siswa baru yang masuk ke ruang permainan.

### 3.3 mulai-game
Digunakan oleh guru untuk memulai permainan.

### 3.4 game-dimulai
Memberitahukan kepada seluruh pengguna bahwa permainan sudah dimulai.

### 3.5 tampil-soal
Mengirimkan informasi soal yang harus dikerjakan oleh siswa.

### 3.6 kirim-jawaban
Digunakan oleh siswa untuk mengirimkan jawaban soal.

### 3.7 hasil-jawaban
Mengirimkan informasi apakah jawaban siswa benar atau salah.

### 3.8 update-skor
Digunakan untuk memperbarui skor siswa atau kelompok selama permainan berlangsung.

### 3.9 selesai-game
Digunakan oleh guru untuk mengakhiri permainan.

### 3.10 game-selesai
Memberitahukan kepada seluruh pengguna bahwa permainan telah berakhir.

## 4. Alur Komunikasi

1. Guru membuat sesi permainan.
2. Siswa bergabung menggunakan kode room.
3. Guru memulai permainan.
4. Soal dikirimkan kepada smartboard dan siswa.
5. Siswa mengirimkan jawaban.
6. Sistem memproses jawaban dan memperbarui skor.
7. Guru mengakhiri permainan.
8. Hasil permainan ditampilkan.

## 5. Catatan

Dokumentasi ini merupakan rancangan event realtime. Implementasi dan pengujian menggunakan Socket.IO dilakukan pada tahap pengembangan realtime.
