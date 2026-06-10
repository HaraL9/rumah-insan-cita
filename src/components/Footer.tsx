import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <p className="text-sm font-bold text-green-400"></p>
          <h2 className="mt-3 text-3xl font-black">
            Rumah Insan Cita Universitas Labuhanbatu
          </h2>
          <p className="mt-4 max-w-xl leading-8 text-gray-300">
            Website ini digunakan untuk menampilkan informasi organisasi,
            pengelolaan buku, pengajuan peminjaman, berita, dan karya tulis.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Navigasi</h3>
          <div className="mt-4 space-y-3 text-gray-300">
            <Link href="/profil" className="block hover:text-green-400">
              Profil
            </Link>
            <Link href="/berita" className="block hover:text-green-400">
              Berita
            </Link>
            <Link href="/buku" className="block hover:text-green-400">
              Buku
            </Link>
            <Link href="/karya-tulis" className="block hover:text-green-400">
              Karya Tulis
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Akses</h3>
          <div className="mt-4 space-y-3 text-gray-300">
            <Link href="/kontak" className="block hover:text-green-400">
              Kontak
            </Link>
            <Link href="/login" className="block hover:text-green-400">
              Login Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-gray-400">
        © 2026 Bidang Literasi. All rights reserved.
      </div>
    </footer>
  );
}