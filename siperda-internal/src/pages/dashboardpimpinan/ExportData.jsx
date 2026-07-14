import { useState } from "react";
import axios from "axios";

import {
  FiDownload,
  FiFileText,
  FiUser,
  FiUsers,
  FiCalendar,
  FiSearch,
} from "react-icons/fi";

import * as XLSX from "xlsx";

function ExportData() {
  const [nip, setNip] = useState("");
  const [unitKerja, setUnitKerja] = useState("");
  const [tanggal, setTanggal] = useState("");

  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // CARI DATA
  // =========================

  const cariData = async () => {
    if (!nip) {
      alert("NIP wajib diisi");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        "http://127.0.0.1:8000/api/dashboard-pimpinan/export",
        {
          params: {
            nip,
            unit_kerja: unitKerja,
            tanggal,
          },
        },
      );

      setLaporan(response.data);

      if (response.data.length === 0) {
        alert("Data tidak ditemukan.");
      }
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // EXPORT EXCEL
  // =========================

  const exportExcel = () => {
    if (laporan.length === 0) {
      alert("Tidak ada data yang dapat diexport.");
      return;
    }

    const data = laporan.map((item) => ({
      ID: item.id,
      NIP_Pelapor: item.nip_pelapor,
      Nama_Pelapor: item.nama_pelapor,
      NIP_Terlapor: item.nip_terlapor,
      Nama_Terlapor: item.nama_terlapor,
      Unit_Kerja: item.unit_kerja_terlapor,
      Jenis_Pelanggaran: item.jenis_pelanggaran,
      Status: item.status,
      Tanggal: item.tanggal_pelanggaran,
      Petugas: item.petugas_pemeriksa,
      Hasil: item.hasil_pemeriksaan,
      Catatan: item.catatan_admin,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan");

    XLSX.writeFile(workbook, `laporan-${nip}.xlsx`);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}

      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Export Data Laporan
        </h1>

        <p className="text-slate-500 mt-2">
          Cari terlebih dahulu data laporan pegawai, kemudian lakukan export.
        </p>
      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl border shadow-sm p-8">
        <div className="grid lg:grid-cols-3 gap-5">
          {/* NIP */}

          <div>
            <label className="font-semibold text-slate-700">
              NIP Pegawai *
            </label>

            <div className="relative mt-2">
              <FiUser className="absolute left-4 top-4 text-slate-400" />

              <input
                type="text"
                placeholder="Masukkan NIP"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                className="input input-bordered w-full pl-12 rounded-2xl"
              />
            </div>
          </div>

          {/* UNIT */}

          <div>
            <label className="font-semibold text-slate-700">Unit Kerja</label>

            <div className="relative mt-2">
              <FiUsers className="absolute left-4 top-4 text-slate-400" />

              <input
                type="text"
                placeholder="Opsional"
                value={unitKerja}
                onChange={(e) => setUnitKerja(e.target.value)}
                className="input input-bordered w-full pl-12 rounded-2xl"
              />
            </div>
          </div>

          {/* TANGGAL */}

          <div>
            <label className="font-semibold text-slate-700">Tanggal</label>

            <div className="relative mt-2">
              <FiCalendar className="absolute left-4 top-4 text-slate-400" />

              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="input input-bordered w-full pl-12 rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* BUTTON CARI */}

        <div className="mt-8">
          <button
            onClick={cariData}
            disabled={loading}
            className="btn btn-primary rounded-xl px-8"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Mencari...
              </>
            ) : (
              <>
                <FiSearch />
                Cari Data
              </>
            )}
          </button>
        </div>
      </div>

      {/* HASIL PENCARIAN */}

      {laporan.length > 0 && (
        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Hasil Pencarian
              </h2>

              <p className="text-slate-500 mt-1">
                Ditemukan <b>{laporan.length}</b> laporan.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead className="bg-slate-100">
                <tr>
                  <th>ID</th>

                  <th>Pelapor</th>

                  <th>Terlapor</th>

                  <th>Unit Kerja</th>

                  <th>Jenis</th>

                  <th>Status</th>

                  <th>Tanggal</th>
                </tr>
              </thead>

              <tbody>
                {laporan.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>

                    <td>{item.nama_pelapor}</td>

                    <td>{item.nama_terlapor}</td>

                    <td>{item.unit_kerja_terlapor}</td>

                    <td>{item.jenis_pelanggaran}</td>

                    <td>
                      <span
                        className={`badge text-white
                        ${
                          item.status === "Selesai"
                            ? "badge-success"
                            : item.status === "Diproses"
                              ? "badge-info"
                              : item.status === "Ditolak"
                                ? "badge-error"
                                : "badge-warning"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>{item.tanggal_pelanggaran}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* BUTTON EXPORT */}

          <div className="p-6 border-t flex gap-4">
            <button
              onClick={exportExcel}
              className="btn btn-success rounded-xl"
            >
              <FiDownload />
              Export Excel
            </button>

            <button className="btn btn-error rounded-xl">
              <FiFileText />
              Export PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExportData;
