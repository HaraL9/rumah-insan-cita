"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const menus = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/berita", label: "Berita" },
  { href: "/buku", label: "Buku" },
  { href: "/karya-tulis", label: "Karya Tulis" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 md:h-12 md:w-12">
              <Image
                src="/logo.png"
                alt="Logo Rumah Insan Cita"
                fill
                className="object-contain p-1.5"
                priority
              />
            </div>

            <div className="leading-tight">
              <h1 className="text-sm font-black text-gray-950 md:text-lg">
                Rumah Insan Cita
              </h1>
              <p className="text-[11px] font-medium text-gray-500 md:text-xs">
                Universitas Labuhanbatu
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-bold text-gray-700 md:flex">
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                className={`transition ${
                  isActive(menu.href)
                    ? "text-green-600"
                    : "hover:text-green-600"
                }`}
              >
                {menu.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/login"
            className="hidden rounded-2xl bg-gray-950 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-600 md:inline-flex"
          >
            Login Admin
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-white shadow-sm md:hidden"
          >
            <span className="space-y-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-white" />
              <span className="block h-0.5 w-5 rounded-full bg-white" />
              <span className="block h-0.5 w-5 rounded-full bg-white" />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[9999] md:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm"
          />

          <aside className="absolute right-0 top-0 flex h-dvh w-[86%] max-w-[360px] flex-col overflow-hidden bg-white shadow-2xl">
            <div className="bg-gradient-to-br from-gray-950 via-green-950 to-black p-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex min-w-0 items-center gap-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-white/20">
                    <Image
                      src="/logo.png"
                      alt="Logo Rumah Insan Cita"
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="line-clamp-2 text-xl font-black leading-tight">
                      Rumah Insan Cita
                    </h2>
                    <p className="mt-1 text-xs font-medium text-gray-300">
                      Universitas Labuhanbatu
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup menu"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-2xl font-black text-white ring-1 ring-white/15"
                >
                  ×
                </button>
              </div>

              <div className="mt-5 rounded-3xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm font-bold text-green-300">Menu Website</p>
                <p className="mt-1 text-xs leading-5 text-gray-300">
                  Pilih halaman yang ingin kamu buka.
                </p>
              </div>
            </div>

            <nav className="flex-1 space-y-2 overflow-y-auto p-5">
              {menus.map((menu) => (
                <Link
                  key={menu.href}
                  href={menu.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-5 py-4 text-base font-bold transition ${
                    isActive(menu.href)
                      ? "bg-green-600 text-white shadow-sm"
                      : "bg-gray-50 text-gray-800 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  <span>{menu.label}</span>
                  <span
                    className={`text-lg ${
                      isActive(menu.href) ? "text-white" : "text-gray-400"
                    }`}
                  >
                    →
                  </span>
                </Link>
              ))}
            </nav>

            <div className="border-t border-gray-200 bg-white p-5">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block rounded-2xl bg-gray-950 px-5 py-4 text-center font-bold text-white shadow-sm transition hover:bg-green-600"
              >
                Login Admin
              </Link>

              <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                Rumah Insan Cita · Media informasi organisasi
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
