"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
  created_at: string;
};

type BookForm = {
  title: string;
  author: string;
  publisher: string;
  published_year: string;
  category: string;
  description: string;
  cover_url: string;
  stock: string;
  is_available: boolean;
};

const initialForm: BookForm = {
  title: "",
  author: "",
  publisher: "",
  published_year: "",
  category: "",
  description: "",
  cover_url: "",
  stock: "0",
  is_available: true,
};

export default function AdminBookManager() {
  const [books, setBooks] = useState<Book[]>([]);
  const [form, setForm] = useState<BookForm>(initialForm);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchBooks() {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("books")
      .select(
        "id, title, author, publisher, published_year, category, description, cover_url, stock, is_available, created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setBooks((data || []) as Book[]);
    setLoading(false);
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  function openAddModal() {
    setForm(initialForm);
    setEditingId(null);
    setCoverFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function openEditModal(book: Book) {
    setEditingId(book.id);

    setForm({
      title: book.title || "",
      author: book.author || "",
      publisher: book.publisher || "",
      published_year: book.published_year ? String(book.published_year) : "",
      category: book.category || "",
      description: book.description || "",
      cover_url: book.cover_url || "",
      stock: String(book.stock ?? 0),
      is_available: book.is_available,
    });

    setCoverFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setCoverFile(null);
    setForm(initialForm);
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleCheckboxChange(event: React.ChangeEvent<HTMLInputElement>) {
    setForm((currentForm) => ({
      ...currentForm,
      is_available: event.target.checked,
    }));
  }

  async function uploadBookCover() {
    if (!coverFile) {
      return form.cover_url || null;
    }

    if (!coverFile.type.startsWith("image/")) {
      throw new Error("File cover harus berupa gambar.");
    }

    const safeFileName = coverFile.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-");

    const filePath = `covers/${Date.now()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("book-covers")
      .upload(filePath, coverFile, {
        contentType: coverFile.type,
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from("book-covers")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    let uploadedCoverUrl = null;

    try {
      uploadedCoverUrl = await uploadBookCover();
    } catch (uploadError) {
      setErrorMessage(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengupload cover buku.",
      );
      setSaving(false);
      return;
    }

    const payload = {
      title: form.title,
      author: form.author || null,
      publisher: form.publisher || null,
      published_year: form.published_year ? Number(form.published_year) : null,
      category: form.category || null,
      description: form.description || null,
      cover_url: uploadedCoverUrl,
      stock: Number(form.stock || 0),
      is_available: form.is_available,
      updated_at: new Date().toISOString(),
    };

    if (editingId) {
      const { error } = await supabase
        .from("books")
        .update(payload)
        .eq("id", editingId);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Data buku berhasil diperbarui.");
    } else {
      const { error } = await supabase.from("books").insert([payload]);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Data buku berhasil ditambahkan.");
    }

    await fetchBooks();
    setSaving(false);
    closeModal();
  }

  async function handleDelete(id: string) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus buku ini? Data yang sudah dihapus tidak bisa dikembalikan.",
    );

    if (!confirmDelete) return;

    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase.from("books").delete().eq("id", id);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setSuccessMessage("Data buku berhasil dihapus.");
    await fetchBooks();
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold text-green-600">Manajemen Buku</p>
            <h2 className="mt-1 text-2xl font-black text-gray-950">
              Daftar Buku
            </h2>
            <p className="mt-2 text-gray-600">
              Kelola data buku, stok, status, dan cover buku dari satu halaman.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="rounded-2xl bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-green-700"
          >
            + Tambah Buku
          </button>
        </div>

        {successMessage && (
          <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
            {successMessage}
          </div>
        )}

        {errorMessage && !modalOpen && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
            <p className="text-gray-600">Memuat data buku...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-2xl font-black text-gray-950">
              Belum ada buku
            </h3>
            <p className="mt-3 text-gray-600">
              Klik tombol Tambah Buku untuk menambahkan data pertama.
            </p>
          </div>
        ) : (
          <div className="grid gap-5">
            {books.map((book) => (
              <div
                key={book.id}
                className="rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
              >
                <div className="grid gap-5 md:grid-cols-[140px_1fr_auto] md:items-center">
                  <div className="flex h-44 items-center justify-center overflow-hidden rounded-3xl bg-gray-50">
                    {book.cover_url ? (
                      <img
                        src={book.cover_url}
                        alt={book.title}
                        className="h-full w-full object-contain p-2"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-700 to-gray-950 text-white">
                        Cover
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                        {book.category || "Tanpa Kategori"}
                      </p>

                      <p
                        className={`rounded-full px-4 py-2 text-xs font-bold ${
                          book.is_available
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {book.is_available ? "Tersedia" : "Tidak tampil"}
                      </p>
                    </div>

                    <h3 className="mt-4 text-2xl font-black text-gray-950">
                      {book.title}
                    </h3>

                    <div className="mt-3 grid gap-2 text-sm text-gray-600 md:grid-cols-3">
                      <p>Penulis: {book.author || "-"}</p>
                      <p>Penerbit: {book.publisher || "-"}</p>
                      <p>Tahun: {book.published_year || "-"}</p>
                    </div>

                    <p className="mt-3 text-sm font-bold text-green-600">
                      Stok: {book.stock}
                    </p>

                    <p className="mt-3 line-clamp-2 leading-7 text-gray-600">
                      {book.description || "Belum ada deskripsi."}
                    </p>
                  </div>

                  <div className="flex gap-3 md:flex-col">
                    <button
                      onClick={() => openEditModal(book)}
                      className="rounded-2xl bg-gray-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(book.id)}
                      className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-950/70 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
              <div>
                <p className="text-sm font-bold text-green-600">
                  {editingId ? "Edit Buku" : "Tambah Buku"}
                </p>
                <h2 className="text-2xl font-black text-gray-950">
                  {editingId ? "Perbarui Data Buku" : "Input Data Buku Baru"}
                </h2>
              </div>

              <button
                onClick={closeModal}
                className="rounded-2xl bg-gray-100 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-red-100 hover:text-red-600"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              {errorMessage && (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                  {errorMessage}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-3">
                <label className="block md:col-span-2">
                  <span className="text-sm font-bold text-gray-800">
                    Judul Buku
                  </span>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan judul buku"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">Stok</span>
                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="0"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Penulis
                  </span>
                  <input
                    type="text"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Nama penulis"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Penerbit
                  </span>
                  <input
                    type="text"
                    name="publisher"
                    value={form.publisher}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Nama penerbit"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">Tahun</span>
                  <input
                    type="number"
                    name="published_year"
                    value={form.published_year}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="2026"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Kategori
                  </span>
                  <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Contoh: Organisasi"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-bold text-gray-800">
                    URL Cover Buku
                  </span>
                  <input
                    type="url"
                    name="cover_url"
                    value={form.cover_url}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Opsional jika tidak upload cover"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Upload Cover
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) => {
                      const file = event.target.files?.[0] || null;
                      setCoverFile(file);
                    }}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                  />
                </label>

                <label className="block md:col-span-3">
                  <span className="text-sm font-bold text-gray-800">
                    Deskripsi
                  </span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan deskripsi singkat buku"
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={form.is_available}
                    onChange={handleCheckboxChange}
                    className="h-5 w-5"
                  />
                  <span className="font-bold text-gray-800">
                    Buku tersedia untuk ditampilkan
                  </span>
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-2xl border border-gray-300 px-6 py-3 font-bold text-gray-700 hover:bg-gray-100"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-2xl bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    {saving
                      ? "Menyimpan..."
                      : editingId
                        ? "Simpan Perubahan"
                        : "Tambah Buku"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
