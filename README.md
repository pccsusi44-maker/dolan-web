# DOLAN — Digital Olah Logika Ajar Nusantara

Project ini terdiri dari backend API (`api`), frontend web React + Vite (`web`), dan dokumentasi (`docs`). Database menggunakan MySQL dengan nama `dolan_db`.

## Menjalankan backend

1. Pastikan MySQL aktif dan database `dolan_db` tersedia.
2. Masuk ke folder `api`.
3. Salin `.env.example` menjadi `.env`, lalu isi konfigurasi database dan JWT secret sendiri.
4. Jalankan `npm install`.
5. Jalankan `npm run dev`.
6. Periksa `http://localhost:5000/api/health`.

## Menjalankan frontend

1. Buka terminal baru di folder `web`.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Buka alamat Vite yang ditampilkan terminal (umumnya `http://localhost:5173`).

## Dokumentasi

- `docs/API.md` — daftar endpoint dan contoh request.
- `docs/EVENTS.md` — rancangan event realtime; Socket.IO server belum diimplementasikan.
- `docs/dolan.postman_collection.json` — koleksi request untuk pengujian API.

Jangan membagikan file `.env`, password database, atau JWT secret. Jangan masukkan folder `node_modules` ke Git atau ZIP pengiriman.
