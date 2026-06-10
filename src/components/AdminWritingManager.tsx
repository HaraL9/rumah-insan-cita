"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Writing = {
  id: string;
  title: string;
  slug: string;
  author: string | null;
  category: string | null;
  description: string | null;
  file_url: string | null;
  published_date: string | null;
  published: boolean;
  created_at: string;
};

type WritingForm = {
  title: string;
  slug: string;
  author: string;
  category: string;
  description: string;
  file_url: string;
  published_date: string;
  published: boolean;
};

const initialForm: WritingForm = {
  title: "",
  slug: "",
  author: "",
  category: "",
  description: "",
  file_url: "",
  published_date: "",
  published: true,
};

function createSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminWritingManager() {
  const [writings, setWritings] = useState<Writing[]>([]);
  const [form, setForm] = useState<WritingForm>(initialForm);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchWritings() {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("writings")
      .select(
        "id, title, slug, author, category, description, file_url, published_date, published, created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setWritings((data || []) as Writing[]);
    setLoading(false);
  }

  useEffect(() => {
    fetchWritings();
  }, []);

  function openAddModal() {
    setForm(initialForm);
    setEditingId(null);
    setPdfFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function openEditModal(item: Writing) {
    setEditingId(item.id);

    setForm({
      title: item.title || "",
      slug: item.slug || "",
      author: item.author || "",
      category: item.category || "",
      description: item.description || "",
      file_url: item.file_url || "",
      published_date: item.published_date || "",
      published: item.published,
    });

    setPdfFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setPdfFile(null);
    setForm(initialForm);
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setForm((currentForm) => {
      if (name === "title" && !editingId) {
        return {
          ...currentForm,
          title: value,
          slug: createSlug(value),
        };
      }

      return {
        ...currentForm,
        [name]: value,
      };
    });
  }

  function handleCheckboxChange(event: React.ChangeEvent<HTMLInputElement>) {
    setForm((currentForm) => ({
      ...currentForm,
      published: event.target.checked,
    }));
  }

  async function uploadPdfFile() {
    if (!pdfFile) {
      return form.file_url || null;
    }

    if (pdfFile.type !== "application/pdf") {
      throw new Error("File harus berformat PDF.");
    }

    const safeFileName = pdfFile.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-");

    const filePath = `karya-tulis/${Date.now()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("writing-files")
      .upload(filePath, pdfFile, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from("writing-files")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    let uploadedFileUrl = null;

    try {
      uploadedFileUrl = await uploadPdfFile();
    } catch (uploadError) {
      setErrorMessage(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengupload file PDF.",
      );
      setSaving(false);
      return;
    }

    const payload = {
      title: form.title,
      slug: form.slug || createSlug(form.title),
      author: form.author || null,
      category: form.category || null,
      description: form.description || null,
      file_url: uploadedFileUrl,
      published_date: form.published_date || null,
      published: form.published,
      updated_at: new Date().toISOString(),
    };

    if (editingId) {
      const { error } = await supabase
        .from("writings")
        .update(payload)
        .eq("id", editingId);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Karya tulis berhasil diperbarui.");
    } else {
      const { error } = await supabase.from("writings").insert([payload]);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Karya tulis berhasil ditambahkan.");
    }

    await fetchWritings();
    setSaving(false);
    closeModal();
  }

  async function handleDelete(id: string) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus karya tulis ini? Data yang sudah dihapus tidak bisa dikembalikan.",
    );

    if (!confirmDelete) return;

    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase.from("writings").delete().eq("id", id);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setSuccessMessage("Karya tulis berhasil dihapus.");
    await fetchWritings();
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold text-green-600">
              Manajemen Karya Tulis
            </p>
            <h2 className="mt-1 text-2xl font-black text-gray-950">
              Daftar Karya Tulis
            </h2>
            <p className="mt-2 text-gray-600">
              Kelola publikasi, file PDF, penulis, kategori, dan status publish.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="rounded-2xl bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-green-700"
          >
            + Tambah Karya Tulis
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
            <p className="text-gray-600">Memuat data karya tulis...</p>
          </div>
        ) : writings.length === 0 ? (
          <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-2xl font-black text-gray-950">
              Belum ada karya tulis
            </h3>
            <p className="mt-3 text-gray-600">
              Klik tombol Tambah Karya Tulis untuk menambahkan data pertama.
            </p>
          </div>
        ) : (
          <div className="grid gap-5">
            {writings.map((item) => (
              <div
                key={item.id}
                className="rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
              >
                <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                        {item.category || "Tanpa Kategori"}
                      </p>

                      <p
                        className={`rounded-full px-4 py-2 text-xs font-bold ${
                          item.published
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.published ? "Published" : "Draft"}
                      </p>
                    </div>

                    <h3 className="mt-4 text-2xl font-black text-gray-950">
                      {item.title}
                    </h3>

                    <div className="mt-3 grid gap-2 text-sm text-gray-600 md:grid-cols-3">
                      <p>Penulis: {item.author || "-"}</p>
                      <p>Tanggal: {item.published_date || "-"}</p>
                      <p>Slug: {item.slug}</p>
                    </div>

                    <p className="mt-3 line-clamp-2 leading-7 text-gray-600">
                      {item.description || "Belum ada deskripsi."}
                    </p>

                    {item.file_url && (
                      <a
                        href={item.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block text-sm font-bold text-green-600 hover:text-green-700"
                      >
                        Buka File PDF →
                      </a>
                    )}
                  </div>

                  <div className="flex gap-3 md:flex-col">
                    <button
                      onClick={() => openEditModal(item)}
                      className="rounded-2xl bg-gray-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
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
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5">
              <div>
                <p className="text-sm font-bold text-green-600">
                  {editingId ? "Edit Karya Tulis" : "Tambah Karya Tulis"}
                </p>
                <h2 className="text-2xl font-black text-gray-950">
                  {editingId
                    ? "Perbarui Data Karya Tulis"
                    : "Input Karya Tulis Baru"}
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
                    Judul Karya Tulis
                  </span>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan judul karya tulis"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Tanggal Publikasi
                  </span>
                  <input
                    type="date"
                    name="published_date"
                    value={form.published_date}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">Slug</span>
                  <input
                    type="text"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="judul-karya-tulis"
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
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Nama penulis"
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
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Artikel, Jurnal, Makalah"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-bold text-gray-800">
                    URL File PDF / Link
                  </span>
                  <input
                    type="url"
                    name="file_url"
                    value={form.file_url}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Opsional jika tidak upload PDF"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Upload PDF
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(event) => {
                      const file = event.target.files?.[0] || null;
                      setPdfFile(file);
                    }}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-green-50 file:px-4 file:py-2 file:font-bold file:text-green-700 focus:border-green-600 focus:ring-4 focus:ring-green-100"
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
                    rows={4}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan deskripsi singkat karya tulis"
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={handleCheckboxChange}
                    className="h-5 w-5"
                  />
                  <span className="font-bold text-gray-800">
                    Publish karya tulis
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
                        : "Tambah Karya"}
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
