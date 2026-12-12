# DOKUMENTASI API DOLAN

**Nama:** DOLAN (Digital Olah Logika Ajar Nusantara)  
**Backend:** Node.js + Express  
**Database:** MySQL (`dolan_db`)  
**Base URL lokal:** `http://localhost:5000`

## 1. Format respons

Respons API menggunakan bentuk umum:

```json
{
  "data": {},
  "pesan": "Keterangan respons"
}
```

Untuk endpoint guru, kirim header `Authorization: Bearer TOKEN_GURU`. Untuk endpoint siswa, gunakan token yang diperoleh dari `/api/mobile/masuk`. Token guru dan token siswa memiliki peran berbeda dan tidak dapat saling menggantikan.

## 2. Pemeriksaan server dan database

| Method | Endpoint | Keterangan | Auth |
|---|---|---|---|
| GET | `/api/health` | Memeriksa server | Tidak |
| GET | `/api/db-test` | Memeriksa koneksi MySQL | Tidak |

## 3. Autentikasi dan pairing

| Method | Endpoint | Keterangan | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Membuat akun guru | Tidak |
| POST | `/api/auth/login` | Login guru dan memperoleh JWT | Tidak |
| POST | `/api/auth/pairing` | Memasangkan smartboard dengan kode pairing | Kode pairing |

**Register guru** — body contoh:

```json
{
  "nama": "Guru DOLAN",
  "email": "guru@example.com",
  "password": "password-minimal-6-karakter",
  "mapel": "Informatika",
  "sekolah": "SMP"
}
```

**Login guru** — body:

```json
{ "email": "guru@example.com", "password": "password" }
```

**Pairing smartboard** — body:

```json
{ "kode_pairing": "KODE_PAIRING_DARI_DATABASE" }
```

Kode pairing harus sudah dibuat dan disimpan pada tabel `smartboard` oleh proses administrasi yang berwenang.

## 4. API guru (wajib token guru)

### Kuis

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/kuis` | Daftar kuis milik guru login |
| POST | `/api/kuis` | Membuat kuis |
| GET | `/api/kuis/:id` | Detail kuis |
| PUT | `/api/kuis/:id` | Mengubah kuis |
| DELETE | `/api/kuis/:id` | Menghapus kuis |

Contoh POST:

```json
{
  "judul": "Kuis Informatika Dasar",
  "mapel": "Informatika",
  "bab": "Pengenalan Komputer",
  "kelas_sasaran": "VII",
  "status": "siap"
}
```

### Soal dan opsi jawaban

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/soal/kuis/:kuisId` | Daftar soal dalam kuis (untuk dashboard guru, termasuk penanda kunci) |
| POST | `/api/soal` | Membuat soal beserta opsi |
| PUT | `/api/soal/:id` | Mengubah soal dan opsi |
| DELETE | `/api/soal/:id` | Menghapus soal |

Contoh POST pilihan ganda:

```json
{
  "kuis_id": 2,
  "tipe": "pilihan_ganda",
  "teks": "Apa kepanjangan dari CPU?",
  "bloom": "C1",
  "kesulitan": "mudah",
  "durasi_detik": 30,
  "pembahasan": "CPU adalah Central Processing Unit.",
  "opsi": [
    { "huruf": "A", "teks": "Central Processing Unit", "is_kunci": true },
    { "huruf": "B", "teks": "Computer Personal Unit", "is_kunci": false },
    { "huruf": "C", "teks": "Central Program Utility", "is_kunci": false },
    { "huruf": "D", "teks": "Control Processing User", "is_kunci": false }
  ]
}
```

**Catatan keamanan:** endpoint soal guru dapat menampilkan `is_kunci`. Aplikasi siswa harus menggunakan endpoint mobile; respons soal mobile tidak menyertakan kunci jawaban.

### Kelas dan siswa

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/kelas` | Daftar kelas guru |
| POST | `/api/kelas` | Membuat kelas |
| PUT | `/api/kelas/:id` | Mengubah kelas |
| DELETE | `/api/kelas/:id` | Menghapus kelas |
| GET | `/api/kelas/:kelasId/siswa` | Daftar siswa dalam kelas |
| POST | `/api/kelas/:kelasId/siswa` | Menambahkan siswa ke kelas |
| GET | `/api/siswa?kelas_id=:kelasId` | Daftar siswa (opsional filter kelas) |
| PUT | `/api/siswa/:id` | Mengubah siswa |
| DELETE | `/api/siswa/:id` | Menghapus siswa |

Contoh membuat kelas:

```json
{ "nama": "Kelas VII A", "tahun_ajaran": "2026/2027", "kode_gabung": "KODE-KELAS-UNIK" }
```

Contoh menambahkan siswa ke `/api/kelas/2/siswa`:

```json
{ "nama": "Andi Saputra", "nis": "2026001", "tim_default": "A" }
```

### Sesi permainan

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/sesi` | Daftar sesi milik guru |
| POST | `/api/sesi` | Membuat sesi dan kode room otomatis |
| GET | `/api/sesi/:id` | Detail sesi |
| PUT | `/api/sesi/:id` | Mengubah sesi |
| DELETE | `/api/sesi/:id` | Menghapus sesi |

Contoh POST:

```json
{
  "kuis_id": 2,
  "kelas_id": 2,
  "nama": "Arena Informatika VII A",
  "template": "speed_clash",
  "mode": "arena",
  "status": "terjadwal",
  "jadwal": "2026-12-15 08:00:00"
}
```

Nilai `template`: `speed_clash` atau `rebut_sawah`. Nilai `mode`: `latihan` atau `arena`. Nilai `status`: `draf`, `terjadwal`, `berlangsung`, atau `selesai`. `kode_room` dibuat oleh backend.

### Laporan

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/laporan/kelas/:id` | Ringkasan aktivitas dan hasil latihan siswa dalam kelas |

Laporan merangkum jumlah siswa, jumlah percobaan latihan, rata-rata skor, dan ringkasan per siswa.

## 5. API aplikasi siswa (token siswa)

Siswa masuk menggunakan NIS dan kode gabung kelas. Skema database yang diberikan tidak memiliki kolom password siswa, sehingga mekanisme ini menggunakan kombinasi NIS + kode gabung; untuk produksi, sekolah sebaiknya menambahkan kredensial atau mekanisme verifikasi yang lebih kuat.

| Method | Endpoint | Keterangan | Auth |
|---|---|---|---|
| POST | `/api/mobile/masuk` | Login siswa menggunakan NIS dan kode gabung | Tidak |
| GET | `/api/mobile/beranda` | Data siswa, sesi aktif, dan daftar latihan | Token siswa |
| POST | `/api/mobile/sesi/gabung` | Bergabung ke sesi menggunakan kode room | Token siswa |
| GET | `/api/mobile/latihan` | Daftar kuis siap untuk kelas siswa | Token siswa |
| POST | `/api/mobile/latihan/:kuisId/mulai` | Membuat percobaan dan mengirim soal tanpa kunci | Token siswa |
| POST | `/api/mobile/latihan/percobaan/:id/jawab` | Mengirim jawaban pilihan | Token siswa |
| GET | `/api/mobile/latihan/percobaan/:id/hasil` | Melihat hasil percobaan | Token siswa |
| GET | `/api/mobile/peringkat?periode=minggu` | Peringkat kelas | Token siswa |

**Login siswa** — body:

```json
{ "nis": "2026001", "kode_gabung": "KODE-KELAS-UNIK" }
```

**Gabung sesi** — body:

```json
{ "kode_room": "ABC123" }
```

**Kirim jawaban pilihan** — body:

```json
{
  "soal_id": 1,
  "opsi_id": 1,
  "waktu_ms": 8500,
  "yakin": "yakin"
}
```

Nilai `yakin` yang diterima: `ragu`, `cukup`, atau `yakin`. Skor akhir percobaan dihitung otomatis setelah semua soal pilihan dijawab, dengan skala 0–100. Percobaan dan skor disimpan pada tabel `latihan` dan `jawaban`.

**Batasan tipe isian:** tabel `soal` pada skema yang diberikan belum memiliki kolom kunci jawaban untuk soal isian. Karena itu endpoint mobile saat ini menolak pengiriman jawaban untuk soal `isian` agar sistem tidak menilai benar/salah secara asal. Tambahkan kolom kunci atau alur koreksi guru sebelum mengaktifkan penilaian soal isian.

Nilai `periode` peringkat: `minggu`, `bulan`, atau `semua`.

## 6. Catatan integrasi dan pengujian

1. Jalankan MySQL dan pastikan database `dolan_db` sudah tersedia.
2. Buat file `api/.env` berdasarkan `api/.env.example`.
3. Jalankan `npm install` di folder `api`, kemudian `npm run dev`.
4. Uji `GET /api/health` dan `GET /api/db-test`.
5. Login guru, lalu gunakan token guru untuk endpoint guru.
6. Login siswa, lalu gunakan token siswa untuk endpoint mobile.
7. Gunakan koleksi `docs/dolan.postman_collection.json` sebagai titik awal pengujian.

Koleksi Postman berisi contoh request, bukan bukti bahwa seluruh request telah berhasil diuji pada komputer pengguna. Pengujian integrasi harus dilakukan dengan MySQL lokal dan data yang sesuai.

## 7. Status implementasi

Kode endpoint guru, sesi, laporan, pairing, dan mobile telah disiapkan di project. Endpoint yang sebelumnya sudah diuji pengguna adalah health/database, autentikasi guru, CRUD kuis, soal, kelas, dan siswa sesuai riwayat pengerjaan. Endpoint baru harus diuji kembali pada database lokal. Fitur realtime Socket.IO belum diimplementasikan.
