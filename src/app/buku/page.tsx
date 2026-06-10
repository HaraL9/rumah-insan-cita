import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import BookCatalog from "@/components/BookCatalog";

export const dynamic = "force-dynamic";

type Book = {
  id: string;
  title: string;
  author: string | null;
  publisher: string | null;
  published_year: number | null;
  category: string | null;
  description: string | null;
  cover_url: string | null;
  stock: number;
  is_available: boolean;
};

export default async function BukuPage() {
  const { data, error } = await supabase
    .from("books")
    .select(
      "id, title, author, publisher, published_year, category, description, cover_url, stock, is_available",
    )
    .eq("is_available", true)
    .order("created_at", { ascending: false });

  const books = (data || []) as Book[];

  const totalBooks = books.length;
  const availableBooks = books.filter((book) => book.stock > 0).length;
  const categories = new Set(
    books
      .map((book) => book.category)
      .filter((category): category is string => Boolean(category)),
  ).size;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 text-gray-950">
        <section className="relative overflow-hidden bg-gray-950 px-6 py-16 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950 to-black" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green-700/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <p className="inline-flex rounded-full bg-green-500/20 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-green-400/30">
              Perpustakaan Digital
            </p>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                  Temukan Buku yang Ingin Kamu Pinjam
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300">
                  Jelajahi koleksi buku Rumah Insan Cita, lihat detail buku,
                  lalu ajukan peminjaman secara online dengan mudah.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-black">{totalBooks}</p>
                  <p className="mt-1 text-xs font-medium text-gray-300">
                    Total Buku
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-black">{availableBooks}</p>
                  <p className="mt-1 text-xs font-medium text-gray-300">
                    Tersedia
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-black">{categories}</p>
                  <p className="mt-1 text-xs font-medium text-gray-300">
                    Kategori
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10">
          {error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
              <p className="font-bold">Gagal mengambil data buku.</p>
              <p className="mt-2 text-sm">{error.message}</p>
            </div>
          )}

          {!error && books.length === 0 && (
            <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-2xl font-black">Belum ada data buku</h2>
              <p className="mt-3 text-gray-600">
                Silakan tambahkan data buku melalui dashboard admin.
              </p>
            </div>
          )}

          {!error && books.length > 0 && <BookCatalog books={books} />}
        </section>
      </main>

      <Footer />
    </>
  );
}