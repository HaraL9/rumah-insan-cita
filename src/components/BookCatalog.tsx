"use client";

import { useMemo, useState } from "react";
import LoanForm from "@/components/LoanForm";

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

type BookCatalogProps = {
  books: Book[];
};

export default function BookCatalog({ books }: BookCatalogProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showLoanForm, setShowLoanForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = useMemo(() => {
    const uniqueCategories = books
      .map((book) => book.category)
      .filter((category): category is string => Boolean(category));

    return ["Semua", ...Array.from(new Set(uniqueCategories))];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return books.filter((book) => {
      const matchCategory =
        activeCategory === "Semua" || book.category === activeCategory;

      const searchableText = [
        book.title,
        book.author,
        book.publisher,
        book.category,
        book.published_year ? String(book.published_year) : "",
      ]
        .join(" ")
        .toLowerCase();

      const matchSearch = !query || searchableText.includes(query);

      return matchCategory && matchSearch;
    });
  }, [books, searchQuery, activeCategory]);

  function closeModal() {
    setSelectedBook(null);
    setShowLoanForm(false);
  }

  return (
    <>
      <div className="-mt-20 rounded-[2rem] border border-gray-200 bg-white/95 p-5 shadow-xl backdrop-blur md:p-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold text-green-600">
              Katalog Perpustakaan
            </p>
            <h2 className="mt-1 text-2xl font-black text-gray-950">
              Pilih Buku Favoritmu
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Gunakan pencarian atau filter kategori untuk menemukan buku lebih
              cepat.
            </p>
          </div>

          <div className="relative w-full lg:w-[380px]">
            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari judul, penulis, kategori..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-4 pl-12 pr-5 text-sm font-medium text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
            />
          </div>
        </div>

        <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition ${
                activeCategory === category
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-gray-500">
          Menampilkan{" "}
          <span className="font-bold text-gray-950">
            {filteredBooks.length}
          </span>{" "}
          dari <span className="font-bold text-gray-950">{books.length}</span>{" "}
          buku
        </p>

        {(searchQuery || activeCategory !== "Semua") && (
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("Semua");
            }}
            className="w-fit rounded-full bg-gray-950 px-5 py-2 text-sm font-bold text-white hover:bg-green-600"
          >
            Reset Filter
          </button>
        )}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="mt-8 rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-black text-gray-950">
            Buku tidak ditemukan
          </h2>
          <p className="mt-3 text-gray-600">
            Coba gunakan kata kunci atau kategori lain.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredBooks.map((book) => {
            const isReady = book.stock > 0 && book.is_available;

            return (
              <button
                key={book.id}
                onClick={() => {
                  setSelectedBook(book);
                  setShowLoanForm(false);
                }}
                className="group relative overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
              >
                <div
                  className={`absolute left-4 top-4 z-10 rounded-full px-3 py-2 text-xs font-bold shadow-lg ${
                    isReady
                      ? "bg-green-600 text-white"
                      : "bg-yellow-400 text-gray-950"
                  }`}
                >
                  {isReady ? "✓ Tersedia" : "◷ Dipinjam"}
                </div>

                <div className="flex h-52 items-center justify-center overflow-hidden rounded-[1.25rem] bg-gray-50">
                  {book.cover_url ? (
                    <img
                      src={book.cover_url}
                      alt={book.title}
                      className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-green-700 to-gray-950 px-5 text-center text-white">
                      <span className="text-sm font-bold">Cover Buku</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 text-center">
                  <p className="mx-auto mb-3 w-fit rounded-full bg-gray-100 px-3 py-1 text-[11px] font-bold text-gray-500">
                    {book.category || "Umum"}
                  </p>

                  <h2 className="truncate text-base font-black leading-tight text-gray-950">
                    {book.title}
                  </h2>

                  <p className="mt-2 truncate text-sm font-medium text-gray-500">
                    {book.author || "Penulis tidak tersedia"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {selectedBook && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/70 px-3 py-4 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
              <div>
                <p className="text-sm font-bold text-green-600">
                  {showLoanForm ? "Form Peminjaman" : "Detail Buku"}
                </p>
                <h2 className="line-clamp-1 text-xl font-black text-gray-950">
                  {selectedBook.title}
                </h2>
              </div>

              <button
                onClick={closeModal}
                className="rounded-2xl bg-gray-100 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-red-100 hover:text-red-600"
              >
                Tutup
              </button>
            </div>

            {!showLoanForm ? (
              <div className="grid flex-1 gap-6 overflow-y-auto p-5 md:grid-cols-[300px_1fr] md:p-6">
                <div className="rounded-[2rem] bg-gray-50 p-4">
                  <div className="flex h-[360px] items-center justify-center rounded-[1.5rem] bg-white">
                    {selectedBook.cover_url ? (
                      <img
                        src={selectedBook.cover_url}
                        alt={selectedBook.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-green-700 to-gray-950 text-white">
                        <span className="font-bold">Cover Buku</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <p
                    className={`inline-block rounded-full px-4 py-2 text-sm font-bold ${
                      selectedBook.stock > 0 && selectedBook.is_available
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {selectedBook.stock > 0 && selectedBook.is_available
                      ? "Tersedia"
                      : "Sedang Dipinjam"}
                  </p>

                  <h1 className="mt-4 text-3xl font-black leading-tight text-gray-950 md:text-4xl">
                    {selectedBook.title}
                  </h1>

                  <p className="mt-2 text-lg font-medium text-gray-600">
                    {selectedBook.author || "Penulis tidak tersedia"}
                  </p>

                  <div className="mt-5 grid gap-3 rounded-[1.5rem] bg-gray-50 p-5 text-gray-700 md:grid-cols-2">
                    <p>
                      <span className="font-bold text-gray-950">Penerbit:</span>{" "}
                      {selectedBook.publisher || "-"}
                    </p>

                    <p>
                      <span className="font-bold text-gray-950">Tahun:</span>{" "}
                      {selectedBook.published_year || "-"}
                    </p>

                    <p>
                      <span className="font-bold text-gray-950">Kategori:</span>{" "}
                      {selectedBook.category || "-"}
                    </p>

                    <p>
                      <span className="font-bold text-gray-950">Stok:</span>{" "}
                      {selectedBook.stock}
                    </p>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-xl font-black text-gray-950">
                      Deskripsi Buku
                    </h3>

                    <p className="mt-3 line-clamp-4 whitespace-pre-line leading-8 text-gray-600">
                      {selectedBook.description || "Belum ada deskripsi buku."}
                    </p>
                  </div>

                  <div className="mt-6">
                    {selectedBook.stock > 0 && selectedBook.is_available ? (
                      <button
                        onClick={() => setShowLoanForm(true)}
                        className="w-full rounded-2xl bg-green-600 px-7 py-4 font-bold text-white shadow-sm transition hover:bg-green-700 md:w-auto"
                      >
                        Ajukan Peminjaman Buku
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full rounded-2xl bg-gray-300 px-7 py-4 font-bold text-gray-600 md:w-auto"
                      >
                        Buku Sedang Tidak Tersedia
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <div className="grid gap-5 md:grid-cols-[260px_1fr]">
                  <div className="rounded-[1.5rem] bg-gray-50 p-4">
                    <div className="flex h-56 items-center justify-center rounded-2xl bg-white md:h-72">
                      {selectedBook.cover_url ? (
                        <img
                          src={selectedBook.cover_url}
                          alt={selectedBook.title}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-green-700 to-gray-950 text-white">
                          <span className="font-bold">Cover Buku</span>
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 line-clamp-2 text-xl font-black text-gray-950">
                      {selectedBook.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-gray-500">
                      {selectedBook.author || "-"}
                    </p>

                    <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-gray-600">
                      <p>
                        <span className="font-bold text-gray-950">Stok:</span>{" "}
                        {selectedBook.stock}
                      </p>
                      <p className="mt-2">
                        <span className="font-bold text-gray-950">
                          Kategori:
                        </span>{" "}
                        {selectedBook.category || "-"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowLoanForm(false)}
                      className="mt-4 w-full rounded-2xl border border-gray-300 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-100"
                    >
                      Lihat Detail Buku
                    </button>
                  </div>

                  <LoanForm
                    bookId={selectedBook.id}
                    bookTitle={selectedBook.title}
                    onBackToBooks={closeModal}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
