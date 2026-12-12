# Backend DOLAN

## Persiapan

1. Pastikan MySQL aktif dan database `dolan_db` sudah dibuat sesuai struktur database project.
2. Salin `.env.example` menjadi `.env` lalu isi konfigurasi MySQL dan `JWT_SECRET` milik sendiri. Jangan mengunggah `.env` ke GitHub.
3. Buka terminal di folder `api`.
4. Jalankan `npm install`.
5. Jalankan `npm run dev`.
6. Buka `http://localhost:5000/api/health`.

## Perintah

- `npm run dev` — menjalankan server dengan nodemon.
- `npm start` — menjalankan server biasa.

## Keamanan token

Endpoint `/api/kuis`, `/api/soal`, `/api/kelas`, `/api/siswa`, `/api/sesi`, dan `/api/laporan` memerlukan JWT guru. Endpoint `/api/mobile` setelah login memerlukan JWT siswa, kecuali `/masuk`. Jangan menukar kedua jenis token.
