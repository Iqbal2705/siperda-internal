import { FiLock, FiUser, FiArrowRight, FiX } from "react-icons/fi";

import { useNavigate, Link } from "react-router-dom";

import { useState } from "react";

import { loginUser } from "../services/authService";

import PopupAlert from "../components/PopupAlert";

import PuzzleCaptcha from "../components/PuzzleCaptcha";

function Login() {
  const navigate = useNavigate();

  const [nip, setNip] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // POPUP CAPTCHA
  const [showCaptcha, setShowCaptcha] = useState(false);

  // MENCEGAH CAPTCHA MEMANGGIL LOGIN LEBIH DARI SEKALI
  const [captchaProcessing, setCaptchaProcessing] = useState(false);

  // POPUP ALERT
  const [popup, setPopup] = useState({
    open: false,
    type: "",
    title: "",
    message: "",
  });

  // KLIK TOMBOL LOGIN
  // BELUM LANGSUNG LOGIN
  // HANYA MEMBUKA CAPTCHA
  const handleLogin = (e) => {
    e.preventDefault();

    if (!nip || !password) {
      setPopup({
        open: true,
        type: "error",
        title: "Data Belum Lengkap",
        message: "Silakan masukkan NIP dan Password terlebih dahulu.",
      });

      setTimeout(() => {
        setPopup((prev) => ({
          ...prev,
          open: false,
        }));
      }, 2000);

      return;
    }

    // BUKA CAPTCHA
    setCaptchaProcessing(false);
    setShowCaptcha(true);
  };

  // LOGIN SEBENARNYA
  // DIJALANKAN SETELAH CAPTCHA BERHASIL
  const processLogin = async () => {
    // MENCEGAH LOGIN DIPANGGIL BERULANG
    if (captchaProcessing) return;

    setCaptchaProcessing(true);

    // TUTUP CAPTCHA
    setShowCaptcha(false);

    setLoading(true);

    try {
      const response = await loginUser({
        nip,
        password,
      });

      // SIMPAN USER
      localStorage.setItem(
        "user",
        JSON.stringify(response.user),
      );

      // POPUP LOGIN BERHASIL
      setPopup({
        open: true,
        type: "success",
        title: "Login Berhasil",
        message: `Selamat datang, ${
          response.user.nama ||
          response.user.name ||
          "Pengguna"
        }`,
      });

      // REDIRECT BERDASARKAN ROLE
      setTimeout(() => {
        if (response.user.role === "admin") {
          navigate("/dashboard-admin");
        } else if (response.user.role === "pimpinan") {
          navigate("/dashboard-pimpinan");
        } else {
          navigate("/");
        }
      }, 1500);
    } catch (error) {
      // POPUP LOGIN GAGAL
      setPopup({
        open: true,
        type: "error",
        title: "Login Gagal",
        message:
          error.response?.data?.message ||
          "NIP atau Password yang Anda masukkan salah.",
      });

      // TUTUP POPUP OTOMATIS
      setTimeout(() => {
        setPopup((prev) => ({
          ...prev,
          open: false,
        }));
      }, 2000);

      // IZINKAN LOGIN ULANG
      setCaptchaProcessing(false);
    } finally {
      setLoading(false);
    }
  };

  // KETIKA CAPTCHA BERHASIL
  const handleCaptchaVerify = (verified) => {
    if (verified && !captchaProcessing) {
      // JEDA AGAR USER BISA MELIHAT
      // STATUS CAPTCHA BERHASIL
      setTimeout(() => {
        processLogin();
      }, 600);
    }
  };

  // TUTUP CAPTCHA
  const closeCaptcha = () => {
    if (!captchaProcessing) {
      setShowCaptcha(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4 py-10"
      style={{
        backgroundImage: "url('/bg-pekanbaru.jpg')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CARD LOGIN */}
      <form
        onSubmit={handleLogin}
        className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-8 py-7 shadow-2xl"
      >
        {/* ICON */}
        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <FiLock className="text-4xl text-cyan-300" />
          </div>
        </div>

        {/* TITLE */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white leading-tight">
            SIPERDA-
            <br />
            INTERNAL
          </h1>

          <p className="text-gray-200 text-sm mt-3">
            Sistem Informasi Pelaporan Pelanggaran Disiplin Pegawai
          </p>

          <h2 className="text-2xl font-bold text-white mt-6">
            Selamat Datang
          </h2>

          <p className="text-gray-300 text-sm mt-1">
            Silakan login untuk melanjutkan
          </p>
        </div>

        {/* INPUT */}
        <div className="mt-6 space-y-4">
          {/* NIP */}
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-xl" />

            <input
              type="text"
              placeholder="Masukkan NIP"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              className="w-full h-14 rounded-2xl bg-white/15 border border-white/20 pl-14 pr-4 text-white placeholder:text-gray-300 outline-none focus:border-cyan-400"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-xl" />

            <input
              type="password"
              placeholder="Masukkan Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 rounded-2xl bg-white/15 border border-white/20 pl-14 pr-4 text-white placeholder:text-gray-300 outline-none focus:border-cyan-400"
              required
            />
          </div>
        </div>

        {/* OPTION */}
        <div className="flex justify-between text-sm text-gray-200 mt-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="checkbox checkbox-info checkbox-sm"
            />

            Ingat saya
          </label>

          <button
            type="button"
            className="hover:text-cyan-300 transition"
          >
            Lupa Password?
          </button>
        </div>

        {/* BUTTON LOGIN */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-soft btn-info w-full h-14 mt-6 text-lg"
        >
          {loading ? (
            <>
              <span className="loading loading-ball loading-lg"></span>
              Loading...
            </>
          ) : (
            <>
              Login
              <FiArrowRight />
            </>
          )}
        </button>

        {/* SIGNUP */}
        <p className="text-center text-gray-200 text-sm mt-5">
          Belum punya akun?

          <Link
            to="/signup"
            className="ml-2 text-cyan-300 font-semibold hover:text-cyan-200"
          >
            SignUp
          </Link>
        </p>
      </form>

      {/* ======================================== */}
      {/* POPUP CAPTCHA */}
      {/* MUNCUL SETELAH TOMBOL LOGIN DIKLIK */}
      {/* ======================================== */}

      {showCaptcha && (
        <div className="fixed inset-0 z-[998] flex items-center justify-center bg-black/70 backdrop-blur-md px-4">
          <div className="relative w-full max-w-md bg-slate-900/95 border border-white/20 rounded-3xl p-7 shadow-2xl">
            {/* TOMBOL CLOSE */}
            <button
              type="button"
              onClick={closeCaptcha}
              className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-gray-300 hover:bg-red-500/20 hover:text-red-300 transition"
            >
              <FiX size={20} />
            </button>

            {/* HEADER CAPTCHA */}
            <div className="mb-6 pr-10">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-4">
                <FiLock className="text-cyan-300 text-2xl" />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Verifikasi Keamanan
              </h2>

              <p className="text-sm text-gray-400 mt-2">
                Selesaikan puzzle di bawah untuk melanjutkan proses login.
              </p>
            </div>

            {/* COMPONENT PUZZLE */}
            <PuzzleCaptcha
              onVerify={handleCaptchaVerify}
            />

            {/* INFO */}
            <p className="text-center text-xs text-gray-500 mt-5">
              Verifikasi ini membantu memastikan bahwa Anda bukan robot.
            </p>
          </div>
        </div>
      )}

      {/* POPUP LOGIN BERHASIL / GAGAL */}
      <PopupAlert
        open={popup.open}
        type={popup.type}
        title={popup.title}
        message={popup.message}
      />
    </div>
  );
}

export default Login;