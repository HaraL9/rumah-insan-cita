import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export const dynamic = "force-dynamic";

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

function formatDate(dateString: string | null) {
  if (!dateString) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export default async function KaryaTulisPage() {
  const { data, error } = await supabase
    .from("writings")
    .select(
      "id, title, slug, author, category, description, file_url, published_date, published, created_at",
    )
    .eq("published", true)
    .order("created_at", { ascending: false });

  const writings = (data || []) as Writing[];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 text-gray-950">
        <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950 to-black" />
          <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-green-700/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <p className="inline-flex rounded-full bg-green-500/20 px-5 py-2 text-sm font-bold text-green-300 ring-1 ring-green-400/30">
              Publikasi
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
              Karya Tulis dan Publikasi Organisasi
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              Baca artikel, makalah, publikasi, dan karya tulis yang
              dipublikasikan oleh organisasi.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          {error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
              <p className="font-bold">Gagal mengambil data karya tulis.</p>
              <p className="mt-2 text-sm">{error.message}</p>
            </div>
          )}

          {!error && writings.length === 0 && (
            <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-2xl font-black">Belum ada karya tulis</h2>
              <p className="mt-3 text-gray-600">
                Karya tulis yang sudah dipublish akan tampil di halaman ini.
              </p>
            </div>
          )}

          {!error && writings.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {writings.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[2rem] border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                      {item.category || "Publikasi"}
                    </p>

                    <p className="text-xs font-medium text-gray-500">
                      {formatDate(item.published_date)}
                    </p>
                  </div>

                  <h2 className="mt-6 line-clamp-2 text-2xl font-black leading-tight text-gray-950">
                    {item.title}
                  </h2>

                  <p className="mt-4 text-sm font-medium text-gray-500">
                    Oleh: {item.author || "-"}
                  </p>

                  <p className="mt-5 line-clamp-4 leading-7 text-gray-600">
                    {item.description || "Belum ada deskripsi karya tulis."}
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={`/karya-tulis/${item.slug}`}
                      className="rounded-2xl bg-gray-950 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-green-600"
                    >
                      Lihat Detail →
                    </Link>

                    {item.file_url && (
                      <a
                        href={item.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-2xl border border-gray-300 px-5 py-3 text-center text-sm font-bold text-gray-700 transition hover:border-green-600 hover:text-green-700"
                      >
                        Buka PDF
                      </a>
                    )}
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