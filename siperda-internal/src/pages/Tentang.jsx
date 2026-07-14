import { useEffect, useState } from "react";

function Tentang() {
  const misi = [
    "Mempermudah proses pelaporan internal",
    "Meningkatkan efektivitas pengawasan",
    "Menyediakan monitoring laporan secara real-time",
    "Mendukung transparansi dan akuntabilitas",
  ];

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 px-6 md:px-20 pb-20 relative overflow-hidden">
      {/* Local keyframes */}
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bg-gradient-animated {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      {/* dekorasi blur gradasi di background */}
      <div className="absolute -top-16 -left-16 w-80 h-80 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      <div className="absolute top-1/3 -right-16 w-80 h-80 bg-gradient-to-br from-indigo-200 to-blue-100 rounded-full blur-[120px] opacity-50 pointer-events-none" />

      <div className="relative">
        {/* HEADER */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 bg-clip-text text-transparent bg-gradient-animated">
            Tentang SIPERDA-INTERNAL
          </h1>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Sistem Informasi Pelaporan Pelanggaran Disiplin Pegawai Internal
            Inspektorat yang dikembangkan untuk mendukung tata kelola pengawasan
            yang transparan, modern, dan terintegrasi.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div
            className="flex justify-center opacity-0 animate-fade-in-up"
            style={{ animationDelay: "150ms" }}
          >
            <div className="relative">
              {/* glow di belakang logo */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-300 to-cyan-300 blur-3xl opacity-30 rounded-full" />

              <img
                src="/logo.png"
                alt="logo"
                className="w-64 mx-auto drop-shadow-xl relative animate-float"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-7 rounded-full bg-gradient-to-b from-blue-600 to-cyan-500"></span>
              Visi Sistem
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Menjadi sistem pelaporan internal yang terpercaya, efisien,
              transparan, dan mampu meningkatkan disiplin pegawai melalui
              pengawasan berbasis teknologi informasi.
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mb-5 flex items-center gap-2">
              <span className="w-2 h-7 rounded-full bg-gradient-to-b from-emerald-500 to-green-400"></span>
              Misi Sistem
            </h2>

            <ul className="space-y-3">
              {misi.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-700 bg-gradient-to-r from-slate-50 to-white border border-slate-100 rounded-xl px-4 py-3 transition-all duration-300 hover:-translate-x-1 hover:shadow-md hover:border-blue-100 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 text-white text-xs font-bold shrink-0 mt-0.5">
                    ✔
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FOOTER CARD */}
        <div
          className="mt-20 rounded-3xl p-10 text-white text-center shadow-xl relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 bg-gradient-animated opacity-0 animate-fade-in-up transition-transform duration-500 hover:scale-[1.01]"
          style={{ animationDelay: "600ms" }}
        >
          {/* highlight dekoratif */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ffffff25_0%,transparent_50%)]" />

          <div className="relative">
            <h2 className="text-3xl font-bold mb-4">SIPERDA-INTERNAL</h2>

            <p className="max-w-2xl mx-auto text-blue-100">
              Sistem digital pengawasan internal untuk mendukung tata kelola
              pemerintahan yang lebih baik dan profesional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tentang;
