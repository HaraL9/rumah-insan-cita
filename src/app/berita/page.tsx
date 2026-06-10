import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export const dynamic = "force-dynamic";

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

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export default async function BeritaPage() {
  const { data, error } = await supabase
    .from("news")
    .select(
      "id, title, slug, excerpt, content, image_url, category, published, created_at",
    )
    .eq("published", true)
    .order("created_at", { ascending: false });

  const newsList = (data || []) as News[];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 text-gray-950">
        <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950 to-black" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green-700/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <p className="inline-flex rounded-full bg-green-500/20 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-green-400/30">
              Berita Organisasi
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
              Informasi dan Kegiatan Terbaru Organisasi
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              Temukan pengumuman, dokumentasi kegiatan, dan informasi terbaru
              yang dikelola langsung melalui dashboard admin.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          {error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
              <p className="font-bold">Gagal mengambil data berita.</p>
              <p className="mt-2 text-sm">{error.message}</p>
            </div>
          )}

          {!error && newsList.length === 0 && (
            <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-2xl font-black">Belum ada berita</h2>
              <p className="mt-3 text-gray-600">
                Berita yang sudah dipublish akan tampil di halaman ini.
              </p>
            </div>
          )}

          {!error && newsList.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {newsList.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-200">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-700 to-gray-950 text-white">
                        <span className="font-bold">Gambar Berita</span>
                      </div>
                    )}

                    <div className="absolute left-5 top-5 rounded-full bg-green-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                      {item.category || "Informasi"}
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm font-medium text-gray-500">
                      {formatDate(item.created_at)}
                    </p>

                    <h2 className="mt-3 line-clamp-2 text-2xl font-black leading-tight text-gray-950">
                      {item.title}
                    </h2>

                    <p className="mt-4 line-clamp-3 leading-7 text-gray-600">
                      {item.excerpt || item.content}
                    </p>

                    <Link
                      href={`/berita/${item.slug}`}
                      className="mt-6 inline-flex rounded-2xl border border-green-600 px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-600 hover:text-white"
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}