import Link from "next/link";

const cards = [
  {
    href: "/admin/buku",
    title: "Kelola Buku",
    total: "Buku",
    desc: "Tambah, edit, hapus, dan upload cover buku.",
    color: "bg-green-600",
  },
  {
    href: "/admin/peminjaman",
    title: "Peminjaman",
    total: "Data",
    desc: "Lihat pengajuan dan ubah status peminjaman.",
    color: "bg-blue-600",
  },
  {
    href: "/admin/berita",
    title: "Kelola Berita",
    total: "Berita",
    desc: "Tambah, edit, hapus, dan upload gambar berita.",
    color: "bg-yellow-500",
  },
  {
    href: "/admin/karya-tulis",
    title: "Karya Tulis",
    total: "Publikasi",
    desc: "Kelola karya tulis dan upload file PDF.",
    color: "bg-purple-600",
  },
];

export default function AdminPage() {
  return (
    <section>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] bg-gradient-to-br from-gray-950 via-green-950 to-black p-8 text-white shadow-sm md:p-10">
          <p className="font-bold text-green-300">Dashboard Admin</p>

          <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Kelola Website Organisasi dengan Mudah
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-gray-300">
            Gunakan dashboard ini untuk mengatur buku, peminjaman, berita,
            karya tulis, file PDF, gambar, dan konten website organisasi.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/admin/buku"
              className="rounded-2xl bg-green-600 px-6 py-3 text-center font-bold text-white transition hover:bg-green-700"
            >
              Kelola Buku
            </Link>

            <Link
              href="/admin/peminjaman"
              className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-center font-bold text-white transition hover:bg-white hover:text-gray-950"
            >
              Lihat Peminjaman
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
          <p className="font-bold text-green-600">Status Sistem</p>

          <h2 className="mt-3 text-2xl font-black text-gray-950">
            Website Aktif
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Data publik dan data admin sudah terhubung ke Supabase. Pastikan
            konten yang ingin tampil di website sudah berstatus publish atau
            tersedia.
          </p>

          <div className="mt-6 rounded-3xl bg-green-50 p-5">
            <p className="font-bold text-green-700">Supabase Connected</p>
            <p className="mt-1 text-sm text-green-700">
              Database, Storage, dan Auth siap digunakan.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${card.color} text-xl font-black text-white`}
            >
              ✓
            </div>

            <p className="text-sm font-bold text-green-600">{card.total}</p>

            <h2 className="mt-2 text-2xl font-black text-gray-950">
              {card.title}
            </h2>

            <p className="mt-4 leading-7 text-gray-600">{card.desc}</p>

            <p className="mt-6 text-sm font-bold text-gray-950 group-hover:text-green-600">
              Buka Halaman →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}