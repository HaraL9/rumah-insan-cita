import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

type WritingDetail = {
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

function formatDate(dateString: string | null) {
  if (!dateString) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export default async function DetailKaryaTulisPage({ params }: Props) {
  const { slug } = await params;

  const { data, error } = await supabase
    .from("writings")
    .select(
      "id, title, slug, author, category, description, file_url, published_date, published, created_at",
    )
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error || !data) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen bg-gray-50 px-6 py-20 text-gray-950">
          <section className="mx-auto max-w-3xl rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
            <p className="inline-flex rounded-full bg-red-50 px-5 py-2 text-sm font-bold text-red-600">
              Karya Tulis Tidak Ditemukan
            </p>

            <h1 className="mt-6 text-3xl font-black md:text-4xl">
              Data karya tulis tidak tersedia
            </h1>

            <p className="mt-4 leading-8 text-gray-600">
              Karya tulis mungkin belum dipublish, sudah dihapus, atau slug
              tidak sesuai dengan data di Supabase.
            </p>

            <Link
              href="/karya-tulis"
              className="mt-8 inline-flex rounded-2xl bg-green-600 px-7 py-4 font-bold text-white transition hover:bg-green-700"
            >
              Kembali ke Karya Tulis
            </Link>
          </section>
        </main>

        <Footer />
      </>
    );
  }

  const writing = data as WritingDetail;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 text-gray-950">
        <section className="relative overflow-hidden bg-gray-950 px-6 py-16 text-white md:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950 to-black" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green-700/20 blur-3xl" />

          <div className="relative mx-auto max-w-5xl">
            <Link
              href="/karya-tulis"
              className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-white/15 transition hover:bg-white hover:text-gray-950"
            >
              ← Kembali ke Karya Tulis
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <p className="rounded-full bg-green-500/20 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-green-400/30">
                {writing.category || "Publikasi"}
              </p>

              <p className="text-sm font-medium text-gray-300">
                {formatDate(writing.published_date)}
              </p>
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              {writing.title}
            </h1>

            <p className="mt-6 text-lg font-medium text-gray-300">
              Oleh: {writing.author || "-"}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-12">
          <article className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:p-10">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-[1.5rem] bg-green-50 p-6">
                <p className="text-sm font-bold text-green-700">Kategori</p>
                <p className="mt-2 text-lg font-black text-gray-950">
                  {writing.category || "Publikasi"}
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-gray-50 p-6">
                <p className="text-sm font-bold text-gray-500">Penulis</p>
                <p className="mt-2 text-lg font-black text-gray-950">
                  {writing.author || "-"}
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-gray-950 p-6 text-white">
                <p className="text-sm font-bold text-green-300">
                  Tanggal Publikasi
                </p>
                <p className="mt-2 text-lg font-black">
                  {formatDate(writing.published_date)}
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-[1.5rem] bg-gray-50 p-6">
              <p className="text-sm font-bold text-green-600">Deskripsi</p>

              <p className="mt-5 whitespace-pre-line text-base leading-9 text-gray-700">
                {writing.description || "Belum ada deskripsi karya tulis."}
              </p>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-black">File Karya Tulis</h2>

              <p className="mt-3 leading-7 text-gray-600">
                File PDF karya tulis dapat dibuka atau diunduh melalui tombol di
                bawah ini.
              </p>

              {writing.file_url ? (
                <a
                  href={writing.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-2xl bg-green-600 px-7 py-4 font-bold text-white transition hover:bg-green-700"
                >
                  Buka / Download PDF
                </a>
              ) : (
                <p className="mt-6 rounded-2xl bg-gray-100 p-5 font-medium text-gray-600">
                  File PDF belum tersedia untuk karya tulis ini.
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/karya-tulis"
                className="rounded-2xl bg-gray-950 px-7 py-4 text-center font-bold text-white transition hover:bg-green-600"
              >
                Lihat Karya Tulis Lainnya
              </Link>

              <Link
                href="/"
                className="rounded-2xl border border-gray-300 px-7 py-4 text-center font-bold text-gray-700 transition hover:border-green-600 hover:text-green-700"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}