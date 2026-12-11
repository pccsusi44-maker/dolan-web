import { ambilDaftarLaporan } from "../data/dummy";
import {
  ambilDaftarKelas,
  simpanKelas,
  hapusKelas,
  tambahSiswa,
  hapusSiswa,
} from "../data/dummy";
import {
  ambilDaftarSesi,
  simpanSesi,
  hapusSesi,
} from "../data/dummy";
import { useState } from "react";
import {
  ambilDaftarSoal,
  simpanSoal,
  hapusSoal,
} from "../data/dummy";

import { Link } from "react-router-dom";



function Page({ title, description, children }) {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "80vh",
        padding: "30px",
        background: "#f0edff",
        color: "#26324b",
        borderRadius: "16px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "24px",
          borderRadius: "14px",
          marginBottom: "25px",
          borderLeft: "6px solid #6c5ce7",
        }}
      >
        <h1 style={{ fontSize: "26px", marginBottom: "8px" }}>
          {title}
        </h1>
        <p style={{ color: "#77778a", fontSize: "14px" }}>
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}



function Card({ title, value, description }) {
  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px #0000000d"
    }}>
      <p style={{ color: "#64748b", margin: 0 }}>{title}</p>
      <h2 style={{ margin: "10px 0" }}>{value}</h2>
      <small style={{ color: "#64748b" }}>{description}</small>
    </div>
  );
}

export function LoginPage() {
  return (
    <Page title="Login Guru DOLAN" description="Masuk ke dashboard pengelolaan pembelajaran.">
      <div style={{ background: "white", padding: 24, borderRadius: 12, maxWidth: 400 }}>
        <label>Email</label>
        <input type="email" placeholder="Masukkan email"
          style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px" }} />
        <label>Password</label>
        <input type="password" placeholder="Masukkan password"
          style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px" }} />
        <Link to="/guru" style={{ display: "inline-block", padding: 12, background: "#4f46e5", color: "white", borderRadius: 8, textDecoration: "none" }}>
          Masuk Dashboard
        </Link>
      </div>
    </Page>
  );
}

export function BerandaPage() {
  return (
    <Page title="Dashboard Guru" description="Selamat datang di DOLAN – Digital Olah Logika Ajar Nusantara.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        <Card title="Bank Soal" value="0" description="Jumlah soal tersimpan" />
        <Card title="Sesi Game" value="0" description="Sesi pembelajaran dibuat" />
        <Card title="Kelas" value="0" description="Kelas yang dikelola" />
        <Card title="Siswa" value="0" description="Siswa terdaftar" />
      </div>
      <h3 style={{ marginTop: 30 }}>Mulai Kelola Pembelajaran</h3>
      <p>Gunakan menu di sebelah kiri untuk mengelola soal, sesi permainan, kelas, dan laporan.</p>
    </Page>
  );
}


export function BankSoalPage() {
  const [daftar, setDaftar] = useState(() => ambilDaftarSoal());
  const [formTampil, setFormTampil] = useState(false);
  const [editId, setEditId] = useState(null);
  const [cari, setCari] = useState("");

  const formAwal = {
    pertanyaan: "",
    opsiA: "",
    opsiB: "",
    opsiC: "",
    opsiD: "",
    jawaban: "A",
    kategori: "Matematika",
  };

  const [form, setForm] = useState(formAwal);

  function bukaTambah() {
    setForm(formAwal);
    setEditId(null);
    setFormTampil(true);
  }

  function bukaEdit(soal) {
    setForm({ ...soal });
    setEditId(soal.id);
    setFormTampil(true);
  }

  function simpan() {
    if (
      !form.pertanyaan.trim() ||
      !form.opsiA.trim() ||
      !form.opsiB.trim() ||
      !form.opsiC.trim() ||
      !form.opsiD.trim()
    ) {
      alert("Semua bagian soal harus diisi!");
      return;
    }

    simpanSoal({
      ...form,
      id: editId,
    });

    setDaftar(ambilDaftarSoal());
    setFormTampil(false);
    setForm(formAwal);
    setEditId(null);
  }

  function hapus(id) {
    if (window.confirm("Yakin ingin menghapus soal ini?")) {
      hapusSoal(id);
      setDaftar(ambilDaftarSoal());
    }
  }

  const hasilCari = daftar.filter((soal) =>
    soal.pertanyaan.toLowerCase().includes(cari.toLowerCase())
  );

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginTop: "6px",
    marginBottom: "14px",
  };

  return (
    <Page
      title="Bank Soal"
      description="Kelola kumpulan soal untuk permainan pembelajaran DOLAN."
    >
      <div style={{ background: "white", padding: "22px", borderRadius: "12px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}>
          <div>
            <h2>Daftar Soal</h2>
            <p>Total soal: {daftar.length}</p>
          </div>

          <button
            onClick={bukaTambah}
            style={{
              padding: "10px 18px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px",
            }}
          >
            + Tambah Soal
          </button>
        </div>

        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari pertanyaan..."
          style={inputStyle}
        />

        {formTampil && (
          <div style={{
            padding: "20px",
            background: "#f5f4ff",
            borderRadius: "10px",
            marginBottom: "22px"
          }}>
            <h3>{editId ? "Edit Soal" : "Tambah Soal Baru"}</h3>

            <label>Pertanyaan</label>
            <textarea
              value={form.pertanyaan}
              onChange={(e) => setForm({ ...form, pertanyaan: e.target.value })}
              style={{ ...inputStyle, minHeight: "75px" }}
            />

            {["A", "B", "C", "D"].map((huruf) => (
              <div key={huruf}>
                <label>Jawaban {huruf}</label>
                <input
                  value={form["opsi" + huruf]}
                  onChange={(e) =>
                    setForm({ ...form, ["opsi" + huruf]: e.target.value })
                  }
                  style={inputStyle}
                />
              </div>
            ))}

            <label>Kategori</label>
            <select
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              style={inputStyle}
            >
              <option>Matematika</option>
              <option>IPA</option>
              <option>IPS</option>
              <option>Bahasa Indonesia</option>
              <option>Bahasa Inggris</option>
              <option>Pengetahuan Umum</option>
            </select>

            <label>Jawaban Benar</label>
            <select
              value={form.jawaban}
              onChange={(e) => setForm({ ...form, jawaban: e.target.value })}
              style={inputStyle}
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>

            <button onClick={simpan} style={{
              padding: "10px 18px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              marginRight: "8px"
            }}>
              Simpan
            </button>

            <button onClick={() => setFormTampil(false)} style={{
              padding: "10px 18px",
              background: "#64748b",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}>
              Batal
            </button>
          </div>
        )}

        {hasilCari.length === 0 ? (
          <p>Belum ada soal yang ditemukan.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f1f2f8" }}>
                  <th style={{ padding: "12px" }}>No.</th>
                  <th style={{ padding: "12px" }}>Pertanyaan</th>
                  <th style={{ padding: "12px" }}>Kategori</th>
                  <th style={{ padding: "12px" }}>Jawaban</th>
                  <th style={{ padding: "12px" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {hasilCari.map((soal, index) => (
                  <tr key={soal.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "12px" }}>{index + 1}</td>
                    <td style={{ padding: "12px" }}>{soal.pertanyaan}</td>
                    <td style={{ padding: "12px" }}>{soal.kategori}</td>
                    <td style={{ padding: "12px" }}>{soal.jawaban}</td>
                    <td style={{ padding: "12px", whiteSpace: "nowrap" }}>
                      <button onClick={() => bukaEdit(soal)} style={{
                        padding: "7px 10px",
                        background: "#f59e0b",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        marginRight: "5px"
                      }}>
                        Edit
                      </button>
                      <button onClick={() => hapus(soal.id)} style={{
                        padding: "7px 10px",
                        background: "#dc2626",
                        color: "white",
                        border: "none",
                        borderRadius: "6px"
                      }}>
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Page>
  );
}

export function FormSoalPage() {
  return (
    <Page title="Form Soal" description="Tambahkan atau ubah soal pembelajaran.">
      <div style={{ background: "white", padding: 20, borderRadius: 12, maxWidth: 650 }}>
        <label>Pertanyaan</label>
        <textarea placeholder="Tuliskan pertanyaan..." style={{ display: "block", width: "100%", minHeight: 90, margin: "8px 0 16px", padding: 10 }} />
        {[1, 2, 3, 4].map((n) => (
          <div key={n} style={{ marginBottom: 12 }}>
            <label>Opsi jawaban {n}</label>
            <input placeholder={`Masukkan opsi ${n}`} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} />
          </div>
        ))}
        <label>Jawaban benar</label>
        <select style={{ display: "block", padding: 10, marginTop: 8 }}>
          <option>Pilih jawaban benar</option>
          <option>Opsi 1</option><option>Opsi 2</option>
          <option>Opsi 3</option><option>Opsi 4</option>
        </select>
        <button style={{ marginTop: 18, padding: 10 }}>Simpan Soal</button>
      </div>
    </Page>
  );
}


export function SesiGamePage() {
  const [daftar, setDaftar] = useState(() => ambilDaftarSesi());
  const [formTampil, setFormTampil] = useState(false);

  const formAwal = {
    namaSesi: "",
    kategori: "Matematika",
    jumlahSoal: 10,
    modeGame: "Speed Clash",
  };

  const [form, setForm] = useState(formAwal);

  function tambahSesi() {
    if (!form.namaSesi.trim()) {
      alert("Nama sesi harus diisi!");
      return;
    }

    simpanSesi({
      ...form,
      jumlahSoal: Number(form.jumlahSoal),
    });

    setDaftar(ambilDaftarSesi());
    setForm(formAwal);
    setFormTampil(false);
  }

  function hapus(id) {
    if (window.confirm("Yakin ingin menghapus sesi ini?")) {
      hapusSesi(id);
      setDaftar(ambilDaftarSesi());
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginTop: "6px",
    marginBottom: "14px",
  };

  return (
    <Page
      title="Sesi Game"
      description="Buat dan kelola sesi permainan pembelajaran."
    >
      <div style={{
        background: "white",
        padding: "22px",
        borderRadius: "12px"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px"
        }}>
          <div>
            <h2>Daftar Sesi Permainan</h2>
            <p>Total sesi: {daftar.length}</p>
          </div>

          <button
            onClick={() => setFormTampil(!formTampil)}
            style={{
              padding: "10px 18px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            + Buat Sesi
          </button>
        </div>

        {formTampil && (
          <div style={{
            background: "#f5f4ff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px"
          }}>
            <h3>Buat Sesi Permainan Baru</h3>

            <label>Nama Sesi</label>
            <input
              value={form.namaSesi}
              onChange={(e) =>
                setForm({ ...form, namaSesi: e.target.value })
              }
              placeholder="Contoh: Kuis Matematika Kelas 8"
              style={inputStyle}
            />

            <label>Kategori Soal</label>
            <select
              value={form.kategori}
              onChange={(e) =>
                setForm({ ...form, kategori: e.target.value })
              }
              style={inputStyle}
            >
              <option>Matematika</option>
              <option>IPA</option>
              <option>IPS</option>
              <option>Bahasa Indonesia</option>
              <option>Bahasa Inggris</option>
              <option>Pengetahuan Umum</option>
            </select>

            <label>Jumlah Soal</label>
            <input
              type="number"
              min="1"
              value={form.jumlahSoal}
              onChange={(e) =>
                setForm({ ...form, jumlahSoal: e.target.value })
              }
              style={inputStyle}
            />

            <label>Mode Permainan</label>
            <select
              value={form.modeGame}
              onChange={(e) =>
                setForm({ ...form, modeGame: e.target.value })
              }
              style={inputStyle}
            >
              <option>Speed Clash</option>
              <option>Rebut Sawah</option>
            </select>

            <button
              onClick={tambahSesi}
              style={{
                padding: "10px 18px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "8px",
                marginRight: "8px"
              }}
            >
              Simpan Sesi
            </button>

            <button
              onClick={() => setFormTampil(false)}
              style={{
                padding: "10px 18px",
                background: "#64748b",
                color: "white",
                border: "none",
                borderRadius: "8px"
              }}
            >
              Batal
            </button>
          </div>
        )}

        {daftar.length === 0 ? (
          <p>Belum ada sesi permainan. Silakan buat sesi baru.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f1f2f8" }}>
                  <th style={{ padding: "12px" }}>No.</th>
                  <th style={{ padding: "12px" }}>Nama Sesi</th>
                  <th style={{ padding: "12px" }}>Kategori</th>
                  <th style={{ padding: "12px" }}>Jumlah Soal</th>
                  <th style={{ padding: "12px" }}>Mode</th>
                  <th style={{ padding: "12px" }}>Kode Room</th>
                  <th style={{ padding: "12px" }}>Status</th>
                  <th style={{ padding: "12px" }}>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {daftar.map((sesi, index) => (
                  <tr key={sesi.id} style={{
                    borderBottom: "1px solid #eee"
                  }}>
                    <td style={{ padding: "12px" }}>{index + 1}</td>
                    <td style={{ padding: "12px" }}>{sesi.namaSesi}</td>
                    <td style={{ padding: "12px" }}>{sesi.kategori}</td>
                    <td style={{ padding: "12px" }}>{sesi.jumlahSoal}</td>
                    <td style={{ padding: "12px" }}>{sesi.modeGame}</td>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                      {sesi.kodeRoom}
                    </td>
                    <td style={{ padding: "12px" }}>{sesi.status}</td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => hapus(sesi.id)}
                        style={{
                          padding: "7px 10px",
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          borderRadius: "6px"
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Page>
  );
}


export function FormSesiPage() {
  return (
    <Page title="Buat Sesi Game" description="Siapkan permainan untuk kelas.">
      <div style={{ background: "white", padding: 20, borderRadius: 12, maxWidth: 550 }}>
        <label>Nama sesi</label>
        <input placeholder="Contoh: Kuis Matematika" style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px" }} />
        <label>Pilih permainan</label>
        <select style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px" }}>
          <option>Speed Clash</option>
          <option>Rebut Sawah</option>
        </select>
        <label>Pilih kelas</label>
        <input placeholder="Contoh: Kelas 7A" style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px" }} />
        <button style={{ padding: 10 }}>Buat Sesi</button>
      </div>
    </Page>
  );
}


export function KelasSiswaPage() {
  const [daftar, setDaftar] = useState(() => ambilDaftarKelas());
  const [formKelas, setFormKelas] = useState(false);
  const [namaKelas, setNamaKelas] = useState("");
  const [tingkat, setTingkat] = useState("VII");
  const [kelasAktif, setKelasAktif] = useState(null);
  const [namaSiswa, setNamaSiswa] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginTop: "6px",
    marginBottom: "14px",
  };

  function buatKelas() {
    if (!namaKelas.trim()) {
      alert("Nama kelas harus diisi!");
      return;
    }

    simpanKelas({
      namaKelas: namaKelas.trim(),
      tingkat,
    });

    setDaftar(ambilDaftarKelas());
    setNamaKelas("");
    setTingkat("VII");
    setFormKelas(false);
  }

  function hapus(id) {
    if (window.confirm("Yakin ingin menghapus kelas ini beserta siswanya?")) {
      hapusKelas(id);
      setDaftar(ambilDaftarKelas());
      if (kelasAktif === id) setKelasAktif(null);
    }
  }

  function simpanNamaSiswa() {
    if (!namaSiswa.trim()) {
      alert("Nama siswa harus diisi!");
      return;
    }

    tambahSiswa(kelasAktif, namaSiswa.trim());
    setDaftar(ambilDaftarKelas());
    setNamaSiswa("");
  }

  function keluarkanSiswa(index) {
    if (window.confirm("Yakin ingin menghapus siswa ini dari kelas?")) {
      hapusSiswa(kelasAktif, index);
      setDaftar(ambilDaftarKelas());
    }
  }

  const kelasTerpilih = daftar.find(
    (kelas) => kelas.id === kelasAktif
  );

  return (
    <Page
      title="Kelas & Siswa"
      description="Kelola data kelas dan siswa yang mengikuti pembelajaran."
    >
      <div style={{
        background: "white",
        padding: "22px",
        borderRadius: "12px"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px"
        }}>
          <div>
            <h2>Daftar Kelas</h2>
            <p>Total kelas: {daftar.length}</p>
          </div>

          <button
            onClick={() => setFormKelas(!formKelas)}
            style={{
              padding: "10px 18px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            + Tambah Kelas
          </button>
        </div>

        {formKelas && (
          <div style={{
            padding: "20px",
            background: "#f5f4ff",
            borderRadius: "10px",
            marginBottom: "20px"
          }}>
            <h3>Tambah Kelas Baru</h3>

            <label>Nama Kelas</label>
            <input
              value={namaKelas}
              onChange={(e) => setNamaKelas(e.target.value)}
              placeholder="Contoh: VII B"
              style={inputStyle}
            />

            <label>Tingkat</label>
            <select
              value={tingkat}
              onChange={(e) => setTingkat(e.target.value)}
              style={inputStyle}
            >
              <option value="VII">VII</option>
              <option value="VIII">VIII</option>
              <option value="IX">IX</option>
            </select>

            <button
              onClick={buatKelas}
              style={{
                padding: "10px 18px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "8px",
                marginRight: "8px"
              }}
            >
              Simpan Kelas
            </button>

            <button
              onClick={() => setFormKelas(false)}
              style={{
                padding: "10px 18px",
                background: "#64748b",
                color: "white",
                border: "none",
                borderRadius: "8px"
              }}
            >
              Batal
            </button>
          </div>
        )}

        {daftar.length === 0 ? (
          <p>Belum ada kelas.</p>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px"
          }}>
            {daftar.map((kelas) => (
              <div
                key={kelas.id}
                style={{
                  padding: "18px",
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px"
                }}
              >
                <h3>{kelas.namaKelas}</h3>
                <p>Tingkat: {kelas.tingkat}</p>
                <p>Jumlah siswa: {kelas.siswa.length}</p>

                <button
                  onClick={() => setKelasAktif(kelas.id)}
                  style={{
                    padding: "8px 12px",
                    background: "#4f46e5",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    marginTop: "10px",
                    marginRight: "6px"
                  }}
                >
                  Lihat Siswa
                </button>

                <button
                  onClick={() => hapus(kelas.id)}
                  style={{
                    padding: "8px 12px",
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    marginTop: "10px"
                  }}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {kelasTerpilih && (
        <div style={{
          background: "white",
          padding: "22px",
          borderRadius: "12px",
          marginTop: "20px"
        }}>
          <h2>Siswa Kelas {kelasTerpilih.namaKelas}</h2>
          <p>Total siswa: {kelasTerpilih.siswa.length}</p>

          <div style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "15px"
          }}>
            <input
              value={namaSiswa}
              onChange={(e) => setNamaSiswa(e.target.value)}
              placeholder="Masukkan nama siswa"
              style={{ ...inputStyle, flex: "1", minWidth: "180px" }}
            />

            <button
              onClick={simpanNamaSiswa}
              style={{
                padding: "10px 18px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "8px",
                marginBottom: "14px"
              }}
            >
              + Tambah Siswa
            </button>
          </div>

          {kelasTerpilih.siswa.length === 0 ? (
            <p>Belum ada siswa di kelas ini.</p>
          ) : (
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f1f2f8" }}>
                  <th style={{ padding: "12px" }}>No.</th>
                  <th style={{ padding: "12px" }}>Nama Siswa</th>
                  <th style={{ padding: "12px" }}>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {kelasTerpilih.siswa.map((siswa, index) => (
                  <tr key={`${kelasTerpilih.id}-${index}`} style={{
                    borderBottom: "1px solid #eee"
                  }}>
                    <td style={{ padding: "12px" }}>{index + 1}</td>
                    <td style={{ padding: "12px" }}>{siswa}</td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => keluarkanSiswa(index)}
                        style={{
                          padding: "7px 10px",
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          borderRadius: "6px"
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </Page>
  );
}



export function LaporanPage() {
  const [laporan] = useState(() => ambilDaftarLaporan());

  const totalPeserta = laporan.reduce(
    (total, item) => total + item.jumlahPeserta,
    0
  );

  const totalSkor = laporan.reduce(
    (total, item) => total + item.skor,
    0
  );

  const rataRata = laporan.length
    ? Math.round(totalSkor / laporan.length)
    : 0;

  const kartuStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #eee",
  };

  return (
    <Page
      title="Laporan"
      description="Pantau hasil dan aktivitas permainan pembelajaran siswa."
    >
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px",
        marginBottom: "22px"
      }}>
        <div style={kartuStyle}>
          <p>Total Sesi Selesai</p>
          <h2>{laporan.length}</h2>
        </div>

        <div style={kartuStyle}>
          <p>Total Peserta</p>
          <h2>{totalPeserta}</h2>
        </div>

        <div style={kartuStyle}>
          <p>Rata-rata Skor</p>
          <h2>{rataRata}</h2>
        </div>
      </div>

      <div style={{
        background: "white",
        padding: "22px",
        borderRadius: "12px"
      }}>
        <h2 style={{ marginBottom: "18px" }}>
          Riwayat Permainan
        </h2>

        {laporan.length === 0 ? (
          <p>Belum ada laporan permainan.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f1f2f8" }}>
                  <th style={{ padding: "12px" }}>No.</th>
                  <th style={{ padding: "12px" }}>Nama Sesi</th>
                  <th style={{ padding: "12px" }}>Kelas</th>
                  <th style={{ padding: "12px" }}>Peserta</th>
                  <th style={{ padding: "12px" }}>Tim Pemenang</th>
                  <th style={{ padding: "12px" }}>Skor</th>
                  <th style={{ padding: "12px" }}>Tanggal</th>
                  <th style={{ padding: "12px" }}>Status</th>
                </tr>
              </thead>

              <tbody>
                {laporan.map((item, index) => (
                  <tr key={item.id} style={{
                    borderBottom: "1px solid #eee"
                  }}>
                    <td style={{ padding: "12px" }}>{index + 1}</td>
                    <td style={{ padding: "12px" }}>{item.namaSesi}</td>
                    <td style={{ padding: "12px" }}>{item.kelas}</td>
                    <td style={{ padding: "12px" }}>{item.jumlahPeserta}</td>
                    <td style={{ padding: "12px" }}>{item.timPemenang}</td>
                    <td style={{ padding: "12px" }}>{item.skor}</td>
                    <td style={{ padding: "12px" }}>{item.tanggal}</td>
                    <td style={{ padding: "12px" }}>
                      <span style={{
                        background: "#dcfce7",
                        color: "#166534",
                        padding: "5px 10px",
                        borderRadius: "20px",
                        fontSize: "12px"
                      }}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Page>
  );
}



export function PengaturanPage() {
  const [pengaturan, setPengaturan] = useState(() => {
    const tersimpan = localStorage.getItem("pengaturanDolan");

    return tersimpan
      ? JSON.parse(tersimpan)
      : {
          namaAplikasi: "DOLAN",
          namaGuru: "Guru DOLAN",
          namaSekolah: "Sekolah Nusantara",
          email: "guru@sekolah.sch.id",
          notifikasi: true,
          suara: true,
        };
  });

  const [pesan, setPesan] = useState("");

  function ubahPengaturan(e) {
    const { name, value, type, checked } = e.target;

    setPengaturan({
      ...pengaturan,
      [name]: type === "checkbox" ? checked : value,
    });

    setPesan("");
  }

  function simpanPengaturan() {
    localStorage.setItem(
      "pengaturanDolan",
      JSON.stringify(pengaturan)
    );

    setPesan("Pengaturan berhasil disimpan!");
  }

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginTop: "6px",
    marginBottom: "16px",
  };

  return (
    <Page
      title="Pengaturan"
      description="Atur informasi aplikasi dan preferensi penggunaan DOLAN."
    >
      <div style={{
        background: "white",
        padding: "24px",
        borderRadius: "12px",
        maxWidth: "750px"
      }}>
        <h2 style={{ marginBottom: "20px" }}>
          Informasi Aplikasi
        </h2>

        <label>Nama Aplikasi</label>
        <input
          name="namaAplikasi"
          value={pengaturan.namaAplikasi}
          onChange={ubahPengaturan}
          style={inputStyle}
        />

        <label>Nama Guru</label>
        <input
          name="namaGuru"
          value={pengaturan.namaGuru}
          onChange={ubahPengaturan}
          style={inputStyle}
        />

        <label>Nama Sekolah</label>
        <input
          name="namaSekolah"
          value={pengaturan.namaSekolah}
          onChange={ubahPengaturan}
          style={inputStyle}
        />

        <label>Email Guru</label>
        <input
          name="email"
          type="email"
          value={pengaturan.email}
          onChange={ubahPengaturan}
          style={inputStyle}
        />

        <hr style={{
          border: "none",
          borderTop: "1px solid #eee",
          margin: "10px 0 20px"
        }} />

        <h2 style={{ marginBottom: "15px" }}>
          Preferensi
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <label>
            <input
              type="checkbox"
              name="notifikasi"
              checked={pengaturan.notifikasi}
              onChange={ubahPengaturan}
            />
            {" "}Aktifkan notifikasi
          </label>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>
            <input
              type="checkbox"
              name="suara"
              checked={pengaturan.suara}
              onChange={ubahPengaturan}
            />
            {" "}Aktifkan suara permainan
          </label>
        </div>

        <button
          onClick={simpanPengaturan}
          style={{
            padding: "11px 20px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Simpan Pengaturan
        </button>

        {pesan && (
          <p style={{
            color: "green",
            marginTop: "15px"
          }}>
            {pesan}
          </p>
        )}
      </div>
    </Page>
  );
}


export function ArenaLoginPage() {
  return (
    <Page title="Arena DOLAN" description="Masukkan kode room untuk bergabung ke permainan.">
      <input placeholder="Masukkan kode room" style={{ padding: 12, marginRight: 8 }} />
      <button style={{ padding: 12 }}>Gabung</button>
    </Page>
  );
}

export function ArenaBerandaPage() {
  return (
    <Page title="Arena Permainan" description="Pilih permainan yang akan ditampilkan.">
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link to="/arena/speed/DEMO01">Speed Clash</Link>
        <Link to="/arena/sawah/DEMO01">Rebut Sawah</Link>
      </div>
    </Page>
  );
}

export function SpeedClashPage() {
  return (
    <Page title="Speed Clash" description="Arena permainan cepat antar tim.">
      <h2>Kode Room: {window.location.pathname.split("/").pop()}</h2>
      <p>Halaman permainan Speed Clash sedang disiapkan.</p>
    </Page>
  );
}

export function RebutSawahPage() {
  return (
    <Page title="Rebut Sawah" description="Arena permainan strategi antar tim.">
      <h2>Kode Room: {window.location.pathname.split("/").pop()}</h2>
      <p>Halaman permainan Rebut Sawah sedang disiapkan.</p>
    </Page>
  );
}
