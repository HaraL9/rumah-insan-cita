"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";

const contactContent = {
  badge: "Kontak Kami",
  title: "Hubungi Rumah Insan Cita",
  description:
    "Silakan hubungi kami untuk informasi organisasi, kegiatan, peminjaman buku, kerja sama, atau publikasi karya tulis.",

  address: "Universitas Labuhanbatu, Rantauprapat, Sumatera Utara",
  email: siteConfig.email || "rumahinsancita@example.com",
  phone: siteConfig.phone || "08xxxxxxxxxx",
  instagram: siteConfig.instagram || "@rumahinsancita",

  officeHours: [
    "Senin - Jumat: 09.00 - 16.00 WIB",
    "Sabtu: 09.00 - 12.00 WIB",
    "Minggu dan hari libur: menyesuaikan kegiatan organisasi",
  ],

  mapTitle: "Lokasi Rumah Insan Cita",
  mapDescription:
    "Lokasi organisasi berada di lingkungan Universitas Labuhanbatu. Gunakan peta berikut sebagai panduan lokasi.",

  mapEmbedUrl:
    "https://www.google.com/maps?q=Universitas%20Labuhanbatu&output=embed",
};

export default function KontakPage() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const emailSubject = subject || "Pesan dari Website Rumah Insan Cita";

    const emailBody = `
Halo Admin Rumah Insan Cita,

Saya ingin mengirim pesan melalui website.

Nama:
${senderName}

Email:
${senderEmail}

Subjek:
${emailSubject}

Pesan:
${message}

Terima kasih.
`.trim();

    const mailtoUrl = `mailto:${contactContent.email}?subject=${encodeURIComponent(
      emailSubject,
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoUrl;

    setSuccessMessage(
      "Aplikasi email akan terbuka. Silakan kirim pesan dari aplikasi email kamu.",
    );
  }

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 text-slate-950">
        <section className="relative overflow-hidden px-6 py-16 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.18),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(15,23,42,0.12),_transparent_24%)]" />
          <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-green-300/20 blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="inline-flex rounded-full bg-green-50 px-5 py-2 text-sm font-bold text-green-700 ring-1 ring-green-100">
                  {contactContent.badge}
                </p>

                <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">
                  {contactContent.title}
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600">
                  {contactContent.description}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/buku"
                    className="rounded-2xl bg-green-600 px-7 py-4 text-center font-bold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-700"
                  >
                    Lihat Perpustakaan
                  </Link>

                  <Link
                    href="/berita"
                    className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-center font-bold text-slate-700 transition hover:border-green-600 hover:text-green-700"
                  >
                    Lihat Kegiatan
                  </Link>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur">
                <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-green-950 to-black p-8 text-white">
                  <p className="text-sm font-bold text-green-300">
                    Informasi Kontak
                  </p>

                  <h2 className="mt-3 text-3xl font-black leading-tight">
                    Terhubung dengan Kami
                  </h2>

                  <div className="mt-7 space-y-4">
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-sm font-bold text-green-300">Alamat</p>
                      <p className="mt-1 leading-7 text-gray-300">
                        {contactContent.address}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-sm font-bold text-green-300">Email</p>
                      <p className="mt-1 break-all leading-7 text-gray-300">
                        {contactContent.email}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-sm font-bold text-green-300">
                        Nomor Kontak
                      </p>
                      <p className="mt-1 leading-7 text-gray-300">
                        {contactContent.phone}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-sm font-bold text-green-300">
                        Instagram
                      </p>
                      <p className="mt-1 leading-7 text-gray-300">
                        {contactContent.instagram}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <p className="font-bold text-green-600">Jam Layanan</p>

                <h2 className="mt-3 text-3xl font-black leading-tight">
                  Waktu Layanan Organisasi
                </h2>

                <div className="mt-6 space-y-4">
                  {contactContent.officeHours.map((item, index) => (
                    <div
                      key={item}
                      className="flex gap-4 rounded-2xl bg-slate-50 p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-700">
                        {index + 1}
                      </div>
                      <p className="leading-7 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-green-950 to-black p-8 text-white shadow-sm">
                <p className="font-bold text-green-300">Catatan</p>

                <h2 className="mt-3 text-3xl font-black leading-tight">
                  Pesan Akan Dikirim melalui Email
                </h2>

                <p className="mt-4 leading-8 text-gray-300">
                  Form ini akan membuka aplikasi email di perangkat kamu dengan
                  isi pesan yang sudah tersusun otomatis. Untuk pengiriman
                  otomatis langsung dari website, nanti bisa ditambahkan layanan
                  email khusus.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
              <p className="font-bold text-green-600">Form Kontak</p>

              <h2 className="mt-3 text-3xl font-black leading-tight">
                Kirim Pesan
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Isi form berikut untuk menghubungi pengelola Rumah Insan Cita.
              </p>

              {successMessage && (
                <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <label className="block">
                  <span className="text-sm font-bold text-slate-800">
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Masukkan nama lengkap"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-slate-800">
                    Email
                  </span>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="contoh@email.com"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-slate-800">
                    Subjek
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Contoh: Informasi peminjaman buku"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-slate-800">
                    Pesan
                  </span>
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                    rows={5}
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    placeholder="Tulis pesan kamu di sini"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-green-600 px-7 py-4 font-bold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-700"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="font-bold text-green-600">Peta Lokasi</p>

              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                {contactContent.mapTitle}
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                {contactContent.mapDescription}
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm ring-1 ring-slate-200">
              <iframe
                title="Peta Lokasi Rumah Insan Cita"
                src={contactContent.mapEmbedUrl}
                className="h-[420px] w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-8 text-white shadow-lg md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-bold text-green-100">Rumah Insan Cita</p>
                <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                  Mari Terhubung dan Berkolaborasi
                </h2>
                <p className="mt-4 max-w-2xl leading-8 text-green-50">
                  Hubungi kami untuk informasi kegiatan, pengelolaan
                  perpustakaan, karya tulis, atau peluang kerja sama.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/profil"
                  className="rounded-2xl bg-white px-7 py-4 text-center font-bold text-slate-950 transition hover:bg-slate-100"
                >
                  Lihat Profil
                </Link>
                <Link
                  href="/buku"
                  className="rounded-2xl border border-white/40 px-7 py-4 text-center font-bold text-white transition hover:bg-white hover:text-slate-950"
                >
                  Buka Perpustakaan
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
