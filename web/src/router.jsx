
import { createBrowserRouter, Navigate } from "react-router-dom";
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");
const redirect = sessionStorage.getItem("redirect");
if (redirect) {
  sessionStorage.removeItem("redirect");
  window.history.replaceState(null, "", basename + redirect);
}
import GuruLayout from "./layouts/GuruLayout";
import ArenaLayout from "./layouts/ArenaLayout";

import {
  LoginPage,
  BerandaPage,
  BankSoalPage,
  FormSoalPage,
  SesiGamePage,
  FormSesiPage,
  KelasSiswaPage,
  LaporanPage,
  PengaturanPage,
  ArenaLoginPage,
  ArenaBerandaPage,
  SpeedClashPage,
  RebutSawahPage,
} from "./pages/Pages.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <LoginPage /> },
  {
    path: "/guru",
    element: <GuruLayout />,
    children: [
      { index: true, element: <BerandaPage /> },
      { path: "bank-soal", element: <BankSoalPage /> },
      { path: "soal/baru", element: <FormSoalPage /> },
      { path: "soal/:id/edit", element: <FormSoalPage /> },
      { path: "sesi", element: <SesiGamePage /> },
      { path: "sesi/baru", element: <FormSesiPage /> },
      { path: "kelas", element: <KelasSiswaPage /> },
      { path: "laporan", element: <LaporanPage /> },
      { path: "pengaturan", element: <PengaturanPage /> },
    ],
  },
  {
    path: "/arena",
    element: <ArenaLayout />,
    children: [
      { index: true, element: <ArenaLoginPage /> },
      { path: "beranda", element: <ArenaBerandaPage /> },
      { path: "speed/:kodeRoom", element: <SpeedClashPage /> },
      { path: "sawah/:kodeRoom", element: <RebutSawahPage /> },
    ],
   },
], {
  basename: basename,
});

export default router;