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

type NewsDetail = {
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

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export default async function DetailBeritaPage({ params }: Props) {
  const { slug } = await params;

  const { data, error } = await supabase
    .from("news")
    .select(
      "id, title, slug, excerpt, content, image_url, category, published, created_at",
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
              Berita Tidak Ditemukan
            </p>

            <h1 className="mt-6 text-3xl font-black md:text-4xl">
              Data berita tidak tersedia
            </h1>

            <p className="mt-4 leading-8 text-gray-600">
              Berita mungkin belum dipublish, sudah dihapus, atau slug tidak
              sesuai dengan data yang ada di Supabase.
            </p>

            <Link
              href="/berita"
              className="mt-8 inline-flex rounded-2xl bg-green-600 px-7 py-4 font-bold text-white transition hover:bg-green-700"
            >
              Kembali ke Daftar Berita
            </Link>
          </section>
        </main>

        <Footer />
      </>
    );
  }

  const news = data as NewsDetail;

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
              href="/berita"
              className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-white/15 transition hover:bg-white hover:text-gray-950"
            >
              ← Kembali ke Berita
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <p className="rounded-full bg-green-500/20 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-green-400/30">
                {news.category || "Informasi"}
              </p>

              <p className="text-sm font-medium text-gray-300">
                {formatDate(news.created_at)}
              </p>
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              {news.title}
            </h1>

            {news.excerpt && (
              <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
                {news.excerpt}
              </p>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-12">
          <article className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm">
            {news.image_url ? (
              <img
                src={news.image_url}
                alt={news.title}
                className="h-72 w-full object-cover md:h-[460px]"
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center bg-gradient-to-br from-green-700 to-gray-950 text-white md:h-[460px]">
                <span className="font-bold">Gambar Berita</span>
              </div>
            )}

            <div className="p-6 md:p-10">
              <div className="rounded-[1.5rem] bg-gray-50 p-6">
                <p className="text-sm font-bold text-green-600">Isi Berita</p>

                <div className="mt-5 whitespace-pre-line text-base leading-9 text-gray-700">
                  {news.content}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/berita"
                  className="rounded-2xl bg-gray-950 px-7 py-4 text-center font-bold text-white transition hover:bg-green-600"
                >
                  Lihat Berita Lainnya
                </Link>

                <Link
                  href="/"
                  className="rounded-2xl border border-gray-300 px-7 py-4 text-center font-bold text-gray-700 transition hover:border-green-600 hover:text-green-700"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}
