import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";

const homeContent = {
  badge: "Rumah Insan Cita Universitas Labuhanbatu",

  heroTitle: "Ruang Bertumbuh untuk Literasi, Kepemimpinan, dan Karya",

  heroDescription:
    "Rumah Insan Cita hadir sebagai wadah pengembangan intelektual, karakter, dan kepedulian sosial mahasiswa. Website ini menjadi pusat informasi organisasi, katalog buku, peminjaman, berita kegiatan, serta publikasi karya tulis.",

  heroImage: "/hero-bg.jpg",

  aboutTitle: "Mengenal Rumah Insan Cita",

  aboutDescription:
    "Rumah Insan Cita merupakan ruang belajar dan berkarya bagi mahasiswa yang memiliki semangat keilmuan, kepemimpinan, dan pengabdian. Melalui kegiatan literasi, diskusi, publikasi, dan pengembangan diri, Rumah Insan Cita berupaya menjadi lingkungan yang mendorong lahirnya gagasan, kreativitas, serta kontribusi positif bagi kampus dan masyarakat.",

  vision:
    "Menjadi wadah pengembangan insan akademis yang berilmu, berkarakter, kritis, kreatif, dan memiliki kepedulian terhadap masyarakat.",

  missions: [
    "Membangun budaya literasi, diskusi, dan kajian ilmiah di lingkungan mahasiswa.",
    "Mengembangkan potensi kepemimpinan, karakter, dan kemampuan berpikir kritis.",
    "Menyediakan ruang publikasi karya tulis dan dokumentasi kegiatan organisasi.",
    "Mendorong kepedulian sosial melalui kegiatan pengabdian dan kolaborasi.",
  ],

  values: [
    {
      title: "Literasi",
      description:
        "Mendorong kebiasaan membaca, menulis, berdiskusi, dan mengembangkan gagasan secara ilmiah.",
    },
    {
      title: "Kepemimpinan",
      description:
        "Membentuk pribadi yang bertanggung jawab, mampu bekerja sama, dan siap mengambil peran.",
    },
    {
      title: "Karya",
      description:
        "Memberikan ruang bagi anggota untuk menghasilkan tulisan, publikasi, dan kontribusi intelektual.",
    },
    {
      title: "Pengabdian",
      description:
        "Menumbuhkan kepedulian terhadap masyarakat melalui kegiatan yang bermanfaat dan berkelanjutan.",
    },
  ],

  features: [
    {
      title: "Katalog Buku",
      description:
        "Pengunjung dapat melihat koleksi buku, membaca detail, dan mengajukan peminjaman secara online.",
      href: "/buku",
    },
    {
      title: "Berita Organisasi",
      description:
        "Informasi kegiatan, pengumuman, dan dokumentasi organisasi dapat diakses secara mudah.",
      href: "/berita",
    },
    {
      title: "Karya Tulis",
      description:
        "Publikasi anggota dapat ditampilkan dalam bentuk artikel, deskripsi, dan file PDF.",
      href: "/karya-tulis",
    },
  ],
};

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-gray-950">
        <section className="relative overflow-hidden bg-gray-950 text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('${homeContent.heroImage}')` }}
          />

          <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950/95 to-black" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-green-700/20 blur-3xl" />

          <div className="relative mx-auto grid min-h-[86vh] max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex rounded-full border border-green-400/30 bg-green-500/15 px-5 py-2 text-sm font-bold text-green-300">
                {homeContent.badge}
              </p>

              <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
                {homeContent.heroTitle}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                {homeContent.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/profil"
                  className="rounded-2xl bg-green-600 px-7 py-4 text-center font-bold text-white shadow-lg shadow-green-950/40 transition hover:bg-green-700"
                >
                  Lihat Profil Organisasi
                </Link>

                <Link
                  href="/buku"
                  className="rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-center font-bold text-white backdrop-blur transition hover:bg-white hover:text-gray-950"
                >
                  Jelajahi Katalog Buku
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem]  bg-white p-2 shadow-2xl backdrop-blur">
              <div className="relative h-[560px] w-full overflow-hidden rounded-[1.5rem] bg-white">
                <Image
                  src="/logoric22.png"
                  alt="Logo Rumah Insan Cita"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="font-bold text-green-600">Profil Singkat</p>

              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                {homeContent.aboutTitle}
              </h2>
            </div>

            <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
              <p className="text-lg leading-9 text-gray-600">
                {homeContent.aboutDescription}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="font-bold text-green-600">Arah Organisasi</p>

              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Visi dan Misi
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Visi dan misi menjadi dasar Rumah Insan Cita dalam menjalankan
                kegiatan organisasi secara terarah dan berkelanjutan.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] bg-gradient-to-br from-gray-950 via-green-950 to-black p-8 text-white shadow-sm">
                <p className="font-bold text-green-300">Visi</p>

                <h3 className="mt-5 text-2xl font-black leading-tight">
                  {homeContent.vision}
                </h3>
              </div>

              <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="font-bold text-green-600">Misi</p>

                <div className="mt-6 space-y-5">
                  {homeContent.missions.map((mission, index) => (
                    <div key={mission} className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-700">
                        {index + 1}
                      </div>

                      <p className="leading-8 text-gray-600">{mission}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-3xl">
            <p className="font-bold text-green-600">Nilai Utama</p>

            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
              Fondasi Gerak Rumah Insan Cita
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Setiap kegiatan diarahkan untuk membangun budaya literasi,
              kepemimpinan, karya, dan pengabdian.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {homeContent.values.map((value, index) => (
              <div
                key={value.title}
                className={`rounded-[2rem] border border-gray-200 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  index === 1
                    ? "bg-gray-950 text-white"
                    : "bg-white text-gray-950"
                }`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-black ${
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
                    index === 1 ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="font-bold text-green-600">Akses Website</p>

              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Fitur yang Dapat Digunakan
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Pengunjung dapat mengakses informasi organisasi, melihat katalog
                buku, mengajukan peminjaman, membaca berita, dan membuka karya
                tulis.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {homeContent.features.map((feature) => (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-xl font-black text-green-700">
                    →
                  </div>

                  <h3 className="text-2xl font-black text-gray-950">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-8 text-gray-600">
                    {feature.description}
                  </p>

                  <p className="mt-7 font-bold text-green-600 group-hover:text-green-700">
                    Buka Halaman →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
