"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type News = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image_url: string | null;
  category: string | null;
  published: boolean;
  created_at: string;
};

type NewsForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image_url: string;
  category: string;
  published: boolean;
};

const initialForm: NewsForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image_url: "",
  category: "",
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

export default function AdminNewsManager() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [form, setForm] = useState<NewsForm>(initialForm);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchNews() {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("news")
      .select(
        "id, title, slug, excerpt, content, image_url, category, published, created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setNewsList((data || []) as News[]);
    setLoading(false);
  }

  useEffect(() => {
    fetchNews();
  }, []);

  function openAddModal() {
    setForm(initialForm);
    setEditingId(null);
    setImageFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function openEditModal(item: News) {
    setEditingId(item.id);

    setForm({
      title: item.title || "",
      slug: item.slug || "",
      excerpt: item.excerpt || "",
      content: item.content || "",
      image_url: item.image_url || "",
      category: item.category || "",
      published: item.published,
    });

    setImageFile(null);
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setImageFile(null);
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

  async function uploadNewsImage() {
    if (!imageFile) {
      return form.image_url || null;
    }

    if (!imageFile.type.startsWith("image/")) {
      throw new Error("File harus berupa gambar.");
    }

    const safeFileName = imageFile.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-");

    const filePath = `berita/${Date.now()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("news-images")
      .upload(filePath, imageFile, {
        contentType: imageFile.type,
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from("news-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    let uploadedImageUrl = null;

    try {
      uploadedImageUrl = await uploadNewsImage();
    } catch (uploadError) {
      setErrorMessage(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengupload gambar berita.",
      );
      setSaving(false);
      return;
    }

    const payload = {
      title: form.title,
      slug: form.slug || createSlug(form.title),
      excerpt: form.excerpt || null,
      content: form.content,
      image_url: uploadedImageUrl,
      category: form.category || null,
      published: form.published,
      updated_at: new Date().toISOString(),
    };

    if (editingId) {
      const { error } = await supabase
        .from("news")
        .update(payload)
        .eq("id", editingId);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Berita berhasil diperbarui.");
    } else {
      const { error } = await supabase.from("news").insert([payload]);

      if (error) {
        setErrorMessage(error.message);
        setSaving(false);
        return;
      }

      setSuccessMessage("Berita berhasil ditambahkan.");
    }

    await fetchNews();
    setSaving(false);
    closeModal();
  }

  async function handleDelete(id: string) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus berita ini? Data yang sudah dihapus tidak bisa dikembalikan.",
    );

    if (!confirmDelete) return;

    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase.from("news").delete().eq("id", id);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setSuccessMessage("Berita berhasil dihapus.");
    await fetchNews();
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold text-green-600">
              Manajemen Berita
            </p>
            <h2 className="mt-1 text-2xl font-black text-gray-950">
              Daftar Berita
            </h2>
            <p className="mt-2 text-gray-600">
              Kelola berita, gambar, status publish, dan informasi organisasi.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="rounded-2xl bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-green-700"
          >
            + Tambah Berita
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
            <p className="text-gray-600">Memuat data berita...</p>
          </div>
        ) : newsList.length === 0 ? (
          <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-2xl font-black text-gray-950">
              Belum ada berita
            </h3>
            <p className="mt-3 text-gray-600">
              Klik tombol Tambah Berita untuk menambahkan data pertama.
            </p>
          </div>
        ) : (
          <div className="grid gap-5">
            {newsList.map((item) => (
              <div
                key={item.id}
                className="rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
              >
                <div className="grid gap-5 md:grid-cols-[220px_1fr_auto] md:items-center">
                  <div className="h-40 overflow-hidden rounded-3xl bg-gray-100">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-700 to-gray-950 text-white">
                        Gambar
                      </div>
                    )}
                  </div>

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

                    <p className="mt-2 text-sm text-gray-500">
                      Slug: {item.slug}
                    </p>

                    <p className="mt-3 line-clamp-2 leading-7 text-gray-600">
                      {item.excerpt || item.content}
                    </p>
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
                  {editingId ? "Edit Berita" : "Tambah Berita"}
                </p>
                <h2 className="text-2xl font-black text-gray-950">
                  {editingId ? "Perbarui Data Berita" : "Input Berita Baru"}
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
                    Judul Berita
                  </span>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan judul berita"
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
                    placeholder="Contoh: Kegiatan"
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
                    placeholder="judul-berita"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-bold text-gray-800">
                    URL Gambar
                  </span>
                  <input
                    type="url"
                    name="image_url"
                    value={form.image_url}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Opsional jika tidak upload gambar"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-gray-800">
                    Upload Gambar
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) => {
                      const file = event.target.files?.[0] || null;
                      setImageFile(file);
                    }}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-green-50 file:px-4 file:py-2 file:font-bold file:text-green-700 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                  />
                </label>

                <label className="block md:col-span-3">
                  <span className="text-sm font-bold text-gray-800">
                    Ringkasan
                  </span>
                  <textarea
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    rows={2}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Ringkasan singkat berita"
                  />
                </label>

                <label className="block md:col-span-3">
                  <span className="text-sm font-bold text-gray-800">
                    Isi Berita
                  </span>
                  <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan isi berita lengkap"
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
                    Publish berita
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
                        : "Tambah Berita"}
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