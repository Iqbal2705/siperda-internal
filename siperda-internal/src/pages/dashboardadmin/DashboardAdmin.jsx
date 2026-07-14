import { useEffect, useState } from "react";
import axios from "axios";

import {
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiTrendingUp,
} from "react-icons/fi";

// Simple count-up hook for animated numbers
function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;

    if (end === 0) {
      setValue(0);
      return;
    }

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);

      // easeOutQuad
      const eased = 1 - (1 - progress) * (1 - progress);

      setValue(Math.round(eased * end));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function StatCard({
  label,
  value,
  icon,
  gradient,
  iconGradient,
  textColor,
  delay,
}) {
  const count = useCountUp(value);

  return (
    <div
      className={`rounded-3xl p-6 shadow-sm border border-white/40 opacity-0 animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br ${gradient}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-500">{label}</p>

          <h1
            className={`text-4xl font-bold mt-2 ${textColor} transition-colors duration-300`}
          >
            {count}
          </h1>
        </div>

        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-white shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-6 bg-gradient-to-br ${iconGradient}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function DashboardAdmin() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    getDashboard();
  }, []);

  const getDashboard = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/dashboard-admin",
      );

      setDashboard(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!dashboard) {
    return (
      <div className="flex flex-col justify-center items-center h-[80vh] text-xl font-semibold text-slate-600 gap-4">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Local keyframes for entrance animations */}
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.35); }
          70% { box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); }
          100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s infinite;
        }
        @keyframes row-fade-in {
          0% { opacity: 0; transform: translateX(-6px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-row-fade-in {
          animation: row-fade-in 0.4s ease-out forwards;
        }
      `}</style>

      {/* HEADER */}
      <div className="opacity-0 animate-fade-in-up rounded-3xl p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg">
        <h1 className="text-4xl font-bold text-white">
          Dashboard Staf Inspektorat
        </h1>

        <p className="text-blue-100 mt-2">
          Monitoring laporan pelanggaran disiplin pegawai internal.
        </p>
      </div>

      {/* CARD */}
      <div className="grid grid-cols-5 gap-6">
        <StatCard
          label="Total Laporan"
          value={dashboard.total_laporan}
          icon={<FiFileText />}
          gradient="from-blue-50 to-blue-100"
          iconGradient="from-blue-500 to-indigo-600"
          textColor="text-blue-600"
          delay={0}
        />

        <StatCard
          label="Menunggu"
          value={dashboard.menunggu}
          icon={<FiAlertCircle />}
          gradient="from-amber-50 to-yellow-100"
          iconGradient="from-yellow-400 to-amber-500"
          textColor="text-yellow-500"
          delay={75}
        />

        <StatCard
          label="Diproses"
          value={dashboard.diproses}
          icon={<FiClock />}
          gradient="from-purple-50 to-fuchsia-100"
          iconGradient="from-purple-500 to-fuchsia-600"
          textColor="text-purple-500"
          delay={150}
        />

        <StatCard
          label="Selesai"
          value={dashboard.selesai}
          icon={<FiCheckCircle />}
          gradient="from-emerald-50 to-green-100"
          iconGradient="from-green-500 to-emerald-600"
          textColor="text-green-500"
          delay={225}
        />

        <StatCard
          label="Ditolak"
          value={dashboard.ditolak}
          icon={<FiXCircle />}
          gradient="from-rose-50 to-red-100"
          iconGradient="from-red-500 to-rose-600"
          textColor="text-red-500"
          delay={300}
        />
      </div>

      {/* RINGKASAN */}
      <div className="grid grid-cols-3 gap-6">
        <div
          className="rounded-3xl shadow-sm border border-white/40 p-6 opacity-0 animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
          style={{ animationDelay: "350ms" }}
        >
          <h2 className="text-lg font-semibold text-slate-600">
            Laporan Hari Ini
          </h2>

          <h1 className="text-5xl font-bold mt-4 bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            {dashboard.laporan_hari_ini}
          </h1>
        </div>

        <div
          className="rounded-3xl shadow-sm border border-white/40 p-6 opacity-0 animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br from-purple-50 via-white to-fuchsia-50"
          style={{ animationDelay: "400ms" }}
        >
          <h2 className="text-lg font-semibold text-slate-600">
            Diproses Hari Ini
          </h2>

          <h1 className="text-5xl font-bold mt-4 bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
            {dashboard.diproses_hari_ini}
          </h1>
        </div>

        <div
          className="rounded-3xl shadow-sm border border-white/40 p-6 opacity-0 animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br from-emerald-50 via-white to-green-50"
          style={{ animationDelay: "450ms" }}
        >
          <h2 className="text-lg font-semibold text-slate-600">
            Selesai Hari Ini
          </h2>

          <h1 className="text-5xl font-bold mt-4 bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
            {dashboard.selesai_hari_ini}
          </h1>
        </div>
      </div>

      {/* AKTIVITAS LAPORAN TERBARU */}
      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b bg-gradient-to-r from-slate-50 to-blue-50">
          <h2 className="text-xl font-bold text-slate-800">
            Aktivitas Laporan Terbaru
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-5 text-left font-semibold text-slate-700">
                  ID
                </th>

                <th className="p-5 text-left font-semibold text-slate-700">
                  Pelapor
                </th>

                <th className="p-5 text-left font-semibold text-slate-700">
                  Terlapor
                </th>

                <th className="p-5 text-left font-semibold text-slate-700">
                  Jenis Pelanggaran
                </th>

                <th className="p-5 text-left font-semibold text-slate-700">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {dashboard.laporan_terbaru.length > 0 ? (
                dashboard.laporan_terbaru.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-slate-50 transition-all duration-200"
                  >
                    <td className="p-5 font-semibold text-slate-800">
                      #{item.id}
                    </td>

                    <td className="p-5 text-slate-700">{item.nama_pelapor}</td>

                    <td className="p-5 text-slate-700">{item.nama_terlapor}</td>

                    <td className="p-5 text-slate-700">
                      {item.jenis_pelanggaran}
                    </td>

                    <td className="p-5">
                      <span
                        className={`badge badge-md font-semibold text-white
                  ${
                    item.status === "Selesai"
                      ? "badge-success"
                      : item.status === "Diproses"
                        ? "badge-secondary"
                        : item.status === "Ditolak"
                          ? "badge-error"
                          : "badge-warning"
                  }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-slate-500">
                    Belum ada aktivitas laporan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRIORITAS */}
      <div className="bg-white rounded-3xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Laporan Prioritas
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Laporan yang harus segera ditindaklanjuti oleh Staf Inspektorat.
            </p>
          </div>

          <span className="badge badge-error badge-outline badge-lg">
            PRIORITAS
          </span>
        </div>

        {dashboard.prioritas.length > 0 ? (
          <div className="bg-gradient-to-r from-red-50 via-rose-50 to-orange-50 border border-red-200 rounded-3xl p-6 flex justify-between items-center">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-red-600">
                {dashboard.prioritas[0].jenis_pelanggaran}
              </h3>

              <div className="space-y-1 text-slate-700">
                <p>
                  <span className="font-semibold">Pelapor :</span>{" "}
                  {dashboard.prioritas[0].nama_pelapor}
                </p>

                <p>
                  <span className="font-semibold">Tanggal Pelanggaran :</span>{" "}
                  {dashboard.prioritas[0].tanggal_pelanggaran}
                </p>

                <p>
                  <span className="font-semibold">Status :</span>

                  <span className="badge badge-warning ml-2">
                    {dashboard.prioritas[0].status}
                  </span>
                </p>
              </div>
            </div>

            <button className="btn btn-error text-white">Tinjau Laporan</button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 bg-slate-50 rounded-2xl">
            <div className="text-5xl mb-3">📄</div>

            <h3 className="text-lg font-semibold text-slate-700">
              Tidak Ada Laporan Prioritas
            </h3>

            <p className="text-slate-500 mt-2 text-center">
              Semua laporan telah diproses atau belum ada laporan yang
              memerlukan penanganan prioritas.
            </p>
          </div>
        )}
      </div>

      {/* INFO */}
      <div
        className="rounded-3xl shadow-sm border p-6 opacity-0 animate-fade-in-up bg-gradient-to-r from-green-50 to-emerald-50"
        style={{ animationDelay: "700ms" }}
      >
        <div className="flex items-center gap-3 text-green-600">
          <FiTrendingUp size={22} className="animate-pulse" />

          <span className="font-medium">
            Sistem berjalan normal dan terhubung ke database.
          </span>
        </div>
      </div>
    </div>
  );
}

export default DashboardAdmin;
