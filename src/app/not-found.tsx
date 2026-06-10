import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-20 text-gray-950">
        <section className="mx-auto max-w-3xl rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="inline-flex rounded-full bg-green-50 px-5 py-2 text-sm font-bold text-green-700">
            404
          </p>

          <h1 className="mt-6 text-4xl font-black md:text-5xl">
            Halaman Tidak Ditemukan
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-8 text-gray-600">
            Maaf, halaman yang kamu cari tidak tersedia di website{" "}
            {siteConfig.name}. Silakan kembali ke beranda atau buka halaman
            lain melalui menu navigasi.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="rounded-2xl bg-green-600 px-7 py-4 font-bold text-white hover:bg-green-700"
            >
              Kembali ke Beranda
            </Link>

            <Link
              href="/buku"
              className="rounded-2xl border border-gray-300 px-7 py-4 font-bold text-gray-700 hover:border-green-600 hover:text-green-700"
            >
              Lihat Daftar Buku
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}