
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./GuruLayout.css";

function GuruLayout() {
  const navigate = useNavigate();

  const menu = [
    { nama: "Beranda", path: "/guru", icon: "🏠", end: true },
    { nama: "Bank Soal", path: "/guru/bank-soal", icon: "📚" },
    { nama: "Sesi Game", path: "/guru/sesi", icon: "🎮" },
    { nama: "Kelas & Siswa", path: "/guru/kelas", icon: "👨‍🎓" },
    { nama: "Laporan", path: "/guru/laporan", icon: "📊" },
    { nama: "Pengaturan", path: "/guru/pengaturan", icon: "⚙️" },
  ];

  return (
    <div className="guru-container">
      <aside className="guru-sidebar">
        <div className="guru-brand">
          <div className="guru-brand-icon">🎓</div>
          <div>
            <h2>DOLAN</h2>
            <span>Digital Olah Logika</span>
          </div>
        </div>

        <div className="guru-menu-title">MENU UTAMA</div>

        <nav className="guru-navigation">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                isActive ? "guru-menu active" : "guru-menu"
              }
            >
              <span>{item.icon}</span>
              {item.nama}
            </NavLink>
          ))}
        </nav>

        <div className="guru-sidebar-bottom">
          <div className="guru-avatar">G</div>
          <div className="guru-profile">
            <strong>Guru DOLAN</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="guru-main">
        <header className="guru-topbar">
          <div>
            <h3>Dashboard Guru</h3>
            <p>Selamat datang di platform pembelajaran DOLAN.</p>
          </div>

          <button
            className="guru-arena-button"
            onClick={() => navigate("/arena")}
          >
            🖥️ Buka Smartboard
          </button>
        </header>

        <section className="guru-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default GuruLayout;
