function Informasi() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 px-6 md:px-20 pb-16">
      {/* HEADER */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-800">Informasi Sistem</h1>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          SIPERDA-INTERNAL merupakan sistem pelaporan pelanggaran disiplin
          pegawai internal Inspektorat yang dirancang untuk meningkatkan
          transparansi, akuntabilitas, dan pengawasan internal.
        </p>
      </div>

      {/* ================= FITUR SISTEM ================= */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-12">
        {[
          {
            title: "Pelaporan Cepat",
            desc: "Pegawai dapat membuat laporan pelanggaran disiplin secara online dengan proses yang cepat, aman, dan terdokumentasi.",
            image: "/bg-pekanbaru.jpg",
            color: "btn-info",
            badge: "badge-info",
          },
          {
            title: "Riwayat Pelaporan",
            desc: "Seluruh riwayat laporan dapat dipantau kembali beserta status pemeriksaan dan tindak lanjut secara realtime.",
            image: "/bg-pekanbaru.jpg",
            color: "btn-success",
            badge: "badge-success",
          },
          {
            title: "Dashboard Monitoring",
            desc: "Staf Inspektorat dan Pimpinan dapat memonitor statistik, laporan, serta hasil pemeriksaan melalui dashboard interaktif.",
            image: "/bg-pekanbaru.jpg",
            color: "btn-primary",
            badge: "badge-primary",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="card image-full shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 overflow-hidden"
          >
            <figure>
              <img
                src={item.image}
                alt={item.title}
                className="object-cover w-full h-full"
              />
            </figure>

            {/* overlay gradasi gelap supaya teks putih tetap terbaca di atas foto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

            <div className="card-body justify-end relative z-10">
              <div
                className={`badge ${item.badge} badge-outline w-fit mb-2 bg-black/20 backdrop-blur-sm`}
              >
                FITUR {index + 1}
              </div>

              <h2 className="card-title text-3xl font-bold text-white drop-shadow-sm">
                {item.title}
              </h2>

              <p className="leading-7 text-base text-white/85">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====================== ALUR PELAPORAN ====================== */}

      <section className="relative mt-24 overflow-hidden">
        {/* background blur */}

        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full blur-[120px] opacity-40"></div>

        <div className="absolute top-1/2 -right-20 w-72 h-72 bg-cyan-200 rounded-full blur-[120px] opacity-40"></div>

        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-indigo-100 rounded-full blur-[120px] opacity-30"></div>

        <div className="relative">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-slate-800">
              Alur Pelaporan
              <span className="text-blue-600"> SIPERDA</span>
            </h2>

            <p className="text-slate-500 mt-5 text-lg">
              Berikut tahapan proses pelaporan pelanggaran disiplin pegawai pada
              Sistem SIPERDA INTERNAL.
            </p>
          </div>

          {(() => {
            const steps = [
              {
                number: 1,
                icon: "📝",
                color: "blue",
                label: "Tahap 1",
                title: "Pegawai Mengisi Laporan",
                desc: "Pegawai mengisi formulir pelaporan dengan memasukkan identitas pelapor, data terlapor, jenis pelanggaran, kronologi kejadian serta bukti pendukung.",
              },
              {
                number: 2,
                icon: "🛡️",
                color: "orange",
                label: "Tahap 2",
                title: "Verifikasi Staf Inspektorat",
                desc: "Laporan diverifikasi oleh Staf Inspektorat untuk memastikan data lengkap dan bukti valid.",
              },
              {
                number: 3,
                icon: "🔍",
                color: "cyan",
                label: "Tahap 3",
                title: "Pemeriksaan Laporan",
                desc: "Tim pemeriksa melakukan analisis laporan, memberikan hasil pemeriksaan dan menentukan status tindak lanjut.",
              },
              {
                number: 4,
                icon: "📊",
                color: "green",
                label: "Tahap 4",
                title: "Monitoring oleh Pimpinan",
                desc: "Pimpinan memonitor seluruh laporan, melihat statistik, laporan per unit kerja serta hasil pemeriksaan secara realtime.",
              },
              {
                number: 5,
                icon: "✅",
                color: "pink",
                label: "Tahap 5",
                title: "Laporan Selesai",
                desc: "Setelah pemeriksaan selesai laporan diarsipkan dan dapat diekspor ke Excel maupun PDF.",
              },
            ];

            const colorMap = {
              blue: {
                dot: "bg-blue-600",
                border: "border-blue-100",
                iconBg: "bg-blue-100",
                text: "text-blue-600",
                line: "bg-blue-300",
              },
              orange: {
                dot: "bg-orange-500",
                border: "border-orange-100",
                iconBg: "bg-orange-100",
                text: "text-orange-500",
                line: "bg-orange-300",
              },
              cyan: {
                dot: "bg-cyan-500",
                border: "border-cyan-100",
                iconBg: "bg-cyan-100",
                text: "text-cyan-500",
                line: "bg-cyan-300",
              },
              green: {
                dot: "bg-green-500",
                border: "border-green-100",
                iconBg: "bg-green-100",
                text: "text-green-500",
                line: "bg-green-300",
              },
              pink: {
                dot: "bg-pink-500",
                border: "border-pink-100",
                iconBg: "bg-pink-100",
                text: "text-pink-500",
                line: "bg-pink-300",
              },
            };

            return (
              <div className="relative max-w-5xl mx-auto">
                {/* garis vertikal tengah, hanya tampil di layar md ke atas */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />

                <div className="space-y-10 md:space-y-0">
                  {steps.map((step, index) => {
                    const c = colorMap[step.color];
                    const isLeft = index % 2 === 0;

                    return (
                      <div
                        key={step.number}
                        className="relative md:flex md:items-center md:min-h-[1px] md:py-8"
                      >
                        {/* Nomor bulat - tengah di desktop, kiri di mobile */}
                        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                          <div
                            className={`w-12 h-12 rounded-full ${c.dot} text-white flex items-center justify-center font-bold shadow-md ring-4 ring-slate-50`}
                          >
                            {step.number}
                          </div>
                        </div>

                        {/* Card kiri */}
                        <div className="md:w-1/2 md:pr-12">
                          {isLeft && (
                            <div
                              className={`card bg-white shadow-xl border ${c.border} hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}
                            >
                              <div className="card-body">
                                <div className="flex items-center gap-4">
                                  {/* nomor untuk mobile */}
                                  <div
                                    className={`md:hidden w-10 h-10 rounded-full ${c.dot} text-white flex items-center justify-center font-bold shrink-0`}
                                  >
                                    {step.number}
                                  </div>

                                  <div
                                    className={`w-16 h-16 rounded-full ${c.iconBg} flex items-center justify-center text-4xl shrink-0`}
                                  >
                                    {step.icon}
                                  </div>

                                  <div>
                                    <span className={`${c.text} font-semibold`}>
                                      {step.label}
                                    </span>

                                    <h3 className="text-2xl md:text-3xl font-bold mt-1 text-slate-800">
                                      {step.title}
                                    </h3>
                                  </div>
                                </div>

                                <p className="text-slate-600 leading-7 md:leading-8 mt-4">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Card kanan */}
                        <div className="md:w-1/2 md:pl-12">
                          {!isLeft && (
                            <div
                              className={`card bg-white shadow-xl border ${c.border} hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}
                            >
                              <div className="card-body">
                                <div className="flex items-center gap-4">
                                  <div
                                    className={`md:hidden w-10 h-10 rounded-full ${c.dot} text-white flex items-center justify-center font-bold shrink-0`}
                                  >
                                    {step.number}
                                  </div>

                                  <div
                                    className={`w-16 h-16 rounded-full ${c.iconBg} flex items-center justify-center text-4xl shrink-0`}
                                  >
                                    {step.icon}
                                  </div>

                                  <div>
                                    <span className={`${c.text} font-semibold`}>
                                      {step.label}
                                    </span>

                                    <h3 className="text-2xl md:text-3xl font-bold mt-1 text-slate-800">
                                      {step.title}
                                    </h3>
                                  </div>
                                </div>

                                <p className="text-slate-600 leading-7 md:leading-8 mt-4">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}

export default Informasi;
