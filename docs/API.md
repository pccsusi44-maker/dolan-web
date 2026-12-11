
# DOKUMENTASI API DOLAN

**Nama Aplikasi:** DOLAN (Digital Olah Logika Ajar Nusantara)  
**Backend:** Node.js dan Express.js  
**Database:** MySQL  
**Base URL:** http://localhost:5000  
**Versi:** 1.0

## 1. Deskripsi

API DOLAN merupakan layanan backend yang digunakan untuk menghubungkan aplikasi web DOLAN dengan database MySQL. API dibuat menggunakan Node.js dan Express.js.

API ini digunakan untuk mengelola data guru, kuis, soal, kelas, siswa, sesi permainan, dan laporan pembelajaran.

## 2. Format Respons

Setiap respons API menggunakan format:

```json
{
  "data": {},
  "pesan": "Keterangan respons"
}
```

Jika permintaan berhasil, bagian data berisi informasi yang diminta.

Jika permintaan gagal, bagian data dapat bernilai null dan pesan berisi keterangan kesalahan.

## 3. Endpoint yang Sudah Dibuat

### A. Pemeriksaan Server

**GET /api/health**

Fungsi: Memeriksa apakah server API berjalan.

URL:
```text
http://localhost:5000/api/health
```

### B. Pemeriksaan Database

**GET /api/db-test**

Fungsi: Memeriksa koneksi antara backend dan database MySQL.

URL:
```text
http://localhost:5000/api/db-test
```

### C. Registrasi Guru

**POST /api/auth/register**

Fungsi: Mendaftarkan akun guru baru.

Request Body:
```json
{
  "nama": "Guru DOLAN",
  "email": "guru@gmail.com",
  "password": "123456",
  "mapel": "Informatika",
  "sekolah": "SMP"
}
```

Respons berhasil (contoh):
```json
{
  "data": {
    "nama": "Guru DOLAN",
    "email": "guru@gmail.com"
  },
  "pesan": "Registrasi berhasil"
}
```

Respons gagal (contoh):
```json
{
  "data": null,
  "pesan": "Email sudah terdaftar"
}
```

### D. Login Guru

**POST /api/auth/login**

Fungsi: Memverifikasi email dan password guru untuk masuk ke aplikasi.

Request Body:
```json
{
  "email": "guru@gmail.com",
  "password": "123456"
}
```

Respons berhasil (contoh):
```json
{
  "data": {
    "token": "TOKEN_JWT",
    "guru": {
      "nama": "Guru DOLAN",
      "email": "guru@gmail.com"
    }
  },
  "pesan": "Login berhasil"
}
```

Respons gagal (contoh):
```json
{
  "data": null,
  "pesan": "Email atau password salah"
}
```

## 4. Rencana Pengembangan Endpoint

Endpoint berikut merupakan kebutuhan pengembangan selanjutnya dan belum dinyatakan aktif sebelum implementasi dan pengujiannya selesai.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/kuis | Menampilkan daftar kuis |
| POST | /api/kuis | Membuat kuis |
| GET | /api/kuis/:id | Melihat detail kuis |
| PUT | /api/kuis/:id | Mengubah kuis |
| DELETE | /api/kuis/:id | Menghapus kuis |
| POST | /api/soal | Menambah soal |
| GET | /api/kelas | Menampilkan kelas |
| POST | /api/kelas | Membuat kelas |
| GET | /api/sesi | Menampilkan sesi |
| POST | /api/sesi | Membuat sesi |
| GET | /api/laporan/kelas/:id | Melihat laporan kelas |

## 5. Endpoint untuk Aplikasi Mobile

Endpoint berikut disiapkan sebagai kebutuhan integrasi dengan aplikasi siswa.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/mobile/masuk | Login siswa |
| GET | /api/mobile/beranda | Menampilkan beranda siswa |
| POST | /api/mobile/sesi/gabung | Bergabung ke sesi |
| GET | /api/mobile/latihan | Menampilkan daftar latihan |
| POST | /api/mobile/latihan/:kuisId/mulai | Memulai latihan |
| POST | /api/mobile/latihan/percobaan/:id/jawab | Mengirim jawaban |
| GET | /api/mobile/latihan/percobaan/:id/hasil | Melihat hasil latihan |
| GET | /api/mobile/peringkat | Melihat peringkat |

## 6. Pengujian API

Pengujian API dilakukan menggunakan aplikasi Postman.

Daftar pengujian:
1. Memeriksa server melalui GET /api/health.
2. Memeriksa koneksi database melalui GET /api/db-test.
3. Menguji registrasi guru melalui POST /api/auth/register.
4. Menguji login guru melalui POST /api/auth/login.

## 7. Riwayat Perubahan

| Versi | Keterangan |
|---|---|
| 1.0 | Pembuatan backend, koneksi database, registrasi, dan login guru |
