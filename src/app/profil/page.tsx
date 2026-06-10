"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";

type Division = {
  bidang: string;
  ketua: string;
  anggota: string[];
  deskripsi: string;
};

const profileContent = {
  badge: "Profil Organisasi",
  title: `Mengenal ${siteConfig.name}`,
  subtitle: `${siteConfig.name} merupakan wadah pengembangan intelektual, literasi, kepemimpinan, dan pengabdian mahasiswa. Website ini hadir sebagai media informasi resmi organisasi yang menampilkan profil, kegiatan, berita, karya tulis, dan layanan perpustakaan digital.`,

  highlightTitle: "Ruang Belajar, Berkarya, dan Bertumbuh",
  highlightDescription:
    "Kami membangun lingkungan organisasi yang mendorong lahirnya pemikiran kritis, semangat membaca, budaya menulis, dan kepedulian sosial.",

  vision:
    "Menjadi wadah pengembangan insan akademis yang berilmu, berkarakter, kritis, kreatif, dan memiliki kepedulian terhadap masyarakat.",

  missions: [
    "Membangun budaya literasi, diskusi, dan kajian ilmiah di lingkungan mahasiswa.",
    "Mengembangkan potensi kepemimpinan, karakter, dan kemampuan berpikir kritis.",
    "Menyediakan ruang publikasi karya tulis serta dokumentasi kegiatan organisasi.",
    "Mendorong kepedulian sosial melalui kegiatan pengabdian dan kolaborasi.",
  ],

  values: [
    {
      title: "Literasi",
      description:
        "Mendorong kebiasaan membaca, menulis, dan berpikir ilmiah sebagai fondasi pengembangan diri.",
    },
    {
      title: "Kepemimpinan",
      description:
        "Membentuk pribadi yang bertanggung jawab, siap mengambil peran, dan mampu bekerja sama.",
    },
    {
      title: "Karya",
      description:
        "Memberikan ruang untuk melahirkan gagasan, tulisan, dan kontribusi intelektual yang bermanfaat.",
    },
    {
      title: "Pengabdian",
      description:
        "Menumbuhkan kepedulian sosial melalui kegiatan yang memberi dampak positif bagi masyarakat.",
    },
  ],

  stats: [
    { value: "4", label: "Bidang Utama" },
    { value: "10+", label: "Program Kegiatan" },
    { value: "100%", label: "Semangat Kolaborasi" },
  ],
};

const divisions: Division[] = [
  {
    bidang: "Bidang Keorganisasian",
    ketua: "Nama Ketua Bidang 1",
    anggota: ["Anggota 1", "Anggota 2", "Anggota 3", "Anggota 4"],
    deskripsi:
      "Bertanggung jawab dalam pengelolaan internal organisasi, administrasi, serta koordinasi program kerja.",
  },
  {
    bidang: "Bidang Literasi dan Kajian Strategis",
    ketua: "Muhammad Yassir",
    anggota: ["Anggota 1", "Anggota 2", "Anggota 3"],
    deskripsi:
      "Mengelola kegiatan diskusi, kajian ilmiah, kelas literasi, dan pengembangan budaya membaca serta menulis.",
  },
  {
    bidang: "Bidang Media dan Publikasi",
    ketua: "Nama Ketua Bidang 3",
    anggota: ["Anggota 1", "Anggota 2", "Anggota 3", "Anggota 4"],
    deskripsi:
      "Mengelola publikasi organisasi, dokumentasi kegiatan, desain konten, dan media informasi digital.",
  },
  {
    bidang: "Bidang Pengabdian dan Kolaborasi",
    ketua: "Nama Ketua Bidang 4",
    anggota: ["Anggota 1", "Anggota 2", "Anggota 3"],
    deskripsi:
      "Berfokus pada kegiatan sosial, pengabdian masyarakat, serta membangun jejaring dan kerja sama.",
  },
];

const cardThemes = [
  {
    box: "from-green-600 to-emerald-700",
    soft: "bg-green-50 text-green-700",
    ring: "ring-green-100",
  },
  {
    box: "from-gray-950 to-slate-800",
    soft: "bg-gray-100 text-gray-800",
    ring: "ring-gray-200",
  },
  {
    box: "from-emerald-500 to-green-700",
    soft: "bg-emerald-50 text-emerald-700",
    ring: "ring-emerald-100",
  },
  {
    box: "from-slate-900 to-green-900",
    soft: "bg-lime-50 text-lime-700",
    ring: "ring-lime-100",
  },
];

export default function ProfilPage() {
  const [selectedDivision, setSelectedDivision] = useState<Division | null>(
    null,
  );

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 text-gray-950">
        <section className="relative overflow-hidden px-6 py-16 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.18),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(15,23,42,0.12),_transparent_24%)]" />
          <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-green-300/20 blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="inline-flex rounded-full bg-green-50 px-5 py-2 text-sm font-bold text-green-700 ring-1 ring-green-100">
                  {profileContent.badge}
                </p>

                <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">
                  {profileContent.title}
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600">
                  {profileContent.subtitle}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/berita"
                    className="rounded-2xl bg-green-600 px-7 py-4 text-center font-bold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-700"
                  >
                    Lihat Kegiatan
                  </Link>

                  <Link
                    href="/karya-tulis"
                    className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-center font-bold text-slate-700 transition hover:border-green-600 hover:text-green-700"
                  >
                    Lihat Karya Tulis
                  </Link>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur">
                <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-green-950 to-black p-8 text-white">
                  <p className="text-sm font-bold text-green-300">
                    Tentang Organisasi
                  </p>

                  <h2 className="mt-3 text-3xl font-black leading-tight">
                    {profileContent.highlightTitle}
                  </h2>

                  <p className="mt-4 leading-8 text-gray-300">
                    {profileContent.highlightDescription}
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {profileContent.stats.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur"
                      >
                        <p className="text-2xl font-black text-white">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs font-medium text-gray-300">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="font-bold text-green-600">Visi Organisasi</p>
              <h2 className="mt-3 text-3xl font-black leading-tight">
                Arah dan Cita Bersama
              </h2>
              <p className="mt-5 text-lg leading-9 text-slate-600">
                {profileContent.vision}
              </p>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="font-bold text-green-600">Misi Organisasi</p>
              <h2 className="mt-3 text-3xl font-black leading-tight">
                Langkah Nyata yang Dijalankan
              </h2>

              <div className="mt-6 space-y-4">
                {profileContent.missions.map((mission, index) => (
                  <div
                    key={mission}
                    className="flex gap-4 rounded-2xl bg-slate-50 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-700">
                      {index + 1}
                    </div>
                    <p className="leading-7 text-slate-600">{mission}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="font-bold text-green-600">Nilai Organisasi</p>
              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Dasar Gerak Rumah Insan Cita
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Organisasi ini bertumbuh dengan semangat literasi, kepemimpinan,
                karya, dan pengabdian.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {profileContent.values.map((value, index) => (
                <div
                  key={value.title}
                  className={`rounded-[2rem] p-7 shadow-sm ring-1 transition hover:-translate-y-1 hover:shadow-xl ${
                    index === 1
                      ? "bg-slate-950 text-white ring-slate-800"
                      : "bg-slate-50 text-slate-950 ring-slate-200"
                  }`}
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-black ${
                      index === 1
                        ? "bg-green-600 text-white"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-black">{value.title}</h3>
                  <p
                    className={`mt-4 leading-7 ${
                      index === 1 ? "text-gray-300" : "text-slate-600"
                    }`}
                  >
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="font-bold text-green-600">Struktur Organisasi</p>
                <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                  Bidang dan Kepengurusan
                </h2>
                <p className="mt-5 leading-8 text-slate-600">
                  Klik salah satu bidang untuk melihat nama ketua bidang dan
                  daftar anggota secara lengkap.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white">
                {divisions.length} Bidang Aktif
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {divisions.map((division, index) => {
                const theme = cardThemes[index % cardThemes.length];

                return (
                  <button
                    key={division.bidang}
                    type="button"
                    onClick={() => setSelectedDivision(division)}
                    className="group text-left"
                  >
                    <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                      <div
                        className={`bg-gradient-to-br ${theme.box} p-6 text-white`}
                      >
                        <p className="text-sm font-bold text-white/80">
                          Bidang
                        </p>
                        <h3 className="mt-2 text-2xl font-black leading-tight">
                          {division.bidang}
                        </h3>
                      </div>

                      <div className="p-6">
                        <div
                          className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ${theme.soft}`}
                        >
                          Ketua: {division.ketua}
                        </div>

                        <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                          {division.deskripsi}
                        </p>

                        <div className="mt-6 flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-500">
                            {division.anggota.length} anggota
                          </span>

                          <span className="font-bold text-green-600 transition group-hover:text-green-700">
                            Lihat Detail →
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-8 text-white shadow-lg md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-bold text-green-100">Mari Terhubung</p>
                <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                  Kenali Organisasi Lebih Dekat melalui Website Resmi
                </h2>
                <p className="mt-4 max-w-2xl leading-8 text-green-50">
                  Buka halaman berita untuk melihat kegiatan, halaman buku untuk
                  mengakses perpustakaan digital, dan halaman karya tulis untuk
                  membaca publikasi anggota.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/berita"
                  className="rounded-2xl bg-white px-7 py-4 text-center font-bold text-slate-950 transition hover:bg-slate-100"
                >
                  Lihat Berita
                </Link>
                <Link
                  href="/buku"
                  className="rounded-2xl border border-white/40 px-7 py-4 text-center font-bold text-white transition hover:bg-white hover:text-slate-950"
                >
                  Buka Perpustakaan
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {selectedDivision && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
          <button
            type="button"
            aria-label="Tutup popup"
            onClick={() => setSelectedDivision(null)}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-slate-200">
            <div className="bg-gradient-to-r from-slate-950 via-green-950 to-black px-6 py-6 text-white md:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-green-300">
                    Struktur Organisasi
                  </p>
                  <h3 className="mt-2 text-2xl font-black md:text-3xl">
                    {selectedDivision.bidang}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDivision(null)}
                  className="rounded-2xl bg-white/10 px-4 py-2 font-bold text-white transition hover:bg-white/20"
                >
                  Tutup
                </button>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="rounded-2xl bg-green-50 p-5">
                <p className="text-sm font-bold text-green-700">Ketua Bidang</p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {selectedDivision.ketua}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <p className="text-sm font-bold text-slate-700">Deskripsi</p>
                <p className="mt-2 leading-8 text-slate-600">
                  {selectedDivision.deskripsi}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-lg font-black text-slate-950">
                  Daftar Anggota
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {selectedDivision.anggota.map((member, index) => (
                    <div
                      key={member}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
                    >
                      <p className="text-xs font-bold text-green-600">
                        Anggota {index + 1}
                      </p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {member}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
