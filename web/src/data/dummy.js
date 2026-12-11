
let daftarSoal = [
  {
    id: 1,
    pertanyaan: "Berapakah hasil dari 5 × 6?",
    opsiA: "11",
    opsiB: "25",
    opsiC: "30",
    opsiD: "35",
    jawaban: "C",
    kategori: "Matematika",
  },
  {
    id: 2,
    pertanyaan: "Apa ibu kota Indonesia?",
    opsiA: "Bandung",
    opsiB: "Jakarta",
    opsiC: "Surabaya",
    opsiD: "Palembang",
    jawaban: "B",
    kategori: "Pengetahuan Umum",
  },
  {
    id: 3,
    pertanyaan: "Planet yang dikenal sebagai Planet Merah adalah?",
    opsiA: "Venus",
    opsiB: "Jupiter",
    opsiC: "Mars",
    opsiD: "Saturnus",
    jawaban: "C",
    kategori: "IPA",
  },
];

export function ambilDaftarSoal() {
  return daftarSoal;
}

export function simpanSoal(data) {
  if (data.id) {
    daftarSoal = daftarSoal.map((soal) =>
      soal.id === Number(data.id)
        ? { ...data, id: Number(data.id) }
        : soal
    );
  } else {
    daftarSoal.push({
      ...data,
      id: Date.now(),
    });
  }
}

export function hapusSoal(id) {
  daftarSoal = daftarSoal.filter(
    (soal) => soal.id !== Number(id)
  );
}

let daftarSesi = [];

export function ambilDaftarSesi() {
  return daftarSesi;
}

export function simpanSesi(data) {
  if (data.id) {
    daftarSesi = daftarSesi.map((sesi) =>
      sesi.id === data.id ? { ...data } : sesi
    );
  } else {
    daftarSesi.push({
      ...data,
      id: Date.now(),
      kodeRoom: Math.random().toString(36).substring(2, 8).toUpperCase(),
      status: "Menunggu",
      tanggal: new Date().toLocaleDateString("id-ID"),
    });
  }
}

export function hapusSesi(id) {
  daftarSesi = daftarSesi.filter((sesi) => sesi.id !== id);
}

let daftarKelas = [
  {
    id: 1,
    namaKelas: "VII A",
    tingkat: "VII",
    jumlahSiswa: 2,
    siswa: ["Andi", "Budi"],
  },
  {
    id: 2,
    namaKelas: "VIII A",
    tingkat: "VIII",
    jumlahSiswa: 2,
    siswa: ["Citra", "Dina"],
  },
];

export function ambilDaftarKelas() {
  return daftarKelas;
}

export function simpanKelas(data) {
  if (data.id) {
    daftarKelas = daftarKelas.map((kelas) =>
      kelas.id === data.id ? { ...data } : kelas
    );
  } else {
    daftarKelas.push({
      ...data,
      id: Date.now(),
      siswa: [],
      jumlahSiswa: 0,
    });
  }
}

export function hapusKelas(id) {
  daftarKelas = daftarKelas.filter(
    (kelas) => kelas.id !== Number(id)
  );
}

export function tambahSiswa(idKelas, namaSiswa) {
  daftarKelas = daftarKelas.map((kelas) => {
    if (kelas.id === Number(idKelas)) {
      const siswa = [...kelas.siswa, namaSiswa];

      return {
        ...kelas,
        siswa,
        jumlahSiswa: siswa.length,
      };
    }

    return kelas;
  });
}

export function hapusSiswa(idKelas, indexSiswa) {
  daftarKelas = daftarKelas.map((kelas) => {
    if (kelas.id === Number(idKelas)) {
      const siswa = kelas.siswa.filter(
        (_, index) => index !== indexSiswa
      );

      return {
        ...kelas,
        siswa,
        jumlahSiswa: siswa.length,
      };
    }

    return kelas;
  });
}

let daftarLaporan = [
  {
    id: 1,
    namaSesi: "Kuis Matematika Kelas VII",
    kelas: "VII A",
    jumlahPeserta: 20,
    timPemenang: "Komering",
    skor: 950,
    tanggal: "10/12/2026",
    status: "Selesai",
  },
  {
    id: 2,
    namaSesi: "Kuis IPA Kelas VIII",
    kelas: "VIII A",
    jumlahPeserta: 25,
    timPemenang: "Ogan",
    skor: 875,
    tanggal: "10/12/2026",
    status: "Selesai",
  },
  {
    id: 3,
    namaSesi: "Kuis Pengetahuan Umum",
    kelas: "VII A",
    jumlahPeserta: 18,
    timPemenang: "Lematang",
    skor: 820,
    tanggal: "11/12/2026",
    status: "Selesai",
  },
];

export function ambilDaftarLaporan() {
  return daftarLaporan;
}
