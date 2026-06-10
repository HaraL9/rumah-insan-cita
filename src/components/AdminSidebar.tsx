"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogoutButton from "@/components/LogoutButton";

const menus = [
  {
    href: "/admin",
    label: "Dashboard",
    description: "Ringkasan admin",
  },
  {
    href: "/admin/buku",
    label: "Kelola Buku",
    description: "Data dan cover buku",
  },
  {
    href: "/admin/peminjaman",
    label: "Peminjaman",
    description: "Status pengajuan",
  },
  {
    href: "/admin/berita",
    label: "Kelola Berita",
    description: "Informasi organisasi",
  },
  {
    href: "/admin/karya-tulis",
    label: "Karya Tulis",
    description: "Publikasi dan PDF",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  }

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 md:hidden">
        <div>
          <p className="text-xs font-bold text-green-600">Admin Panel</p>
          <h1 className="text-lg font-black text-gray-950">RIC UNIV LAB</h1>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-gray-950 px-4 py-3 text-sm font-bold text-white"
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[999] md:hidden">
          <button
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60"
          />

          <aside className="absolute left-0 top-0 h-full w-80 max-w-[85%] bg-white p-6 shadow-2xl">
            <div className="mb-8 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-green-600">Admin Panel</p>
                <h2 className="mt-1 text-2xl font-black text-gray-950">
                  RIC UNIV LABUHANBATU
                </h2>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="rounded-xl border border-gray-200 px-3 py-2 text-sm font-bold"
              >
                X
              </button>
            </div>

            <nav className="space-y-3">
              {menus.map((menu) => (
                <Link
                  key={menu.href}
                  href={menu.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-4 transition ${
                    isActive(menu.href)
                      ? "bg-green-600 text-white"
                      : "bg-gray-50 text-gray-800 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  <p className="font-bold">{menu.label}</p>
                  <p
                    className={`mt-1 text-xs ${
                      isActive(menu.href) ? "text-green-50" : "text-gray-500"
                    }`}
                  >
                    {menu.description}
                  </p>
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <LogoutButton />
            </div>
          </aside>
        </div>
      )}

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-80 border-r border-gray-200 bg-white p-6 md:block">
        <Link href="/admin" className="block">
          <p className="text-xs font-bold text-green-600">Admin Panel</p>
          <h2 className="mt-1 text-2xl font-black text-gray-950">
            RIV UNIV LABUHANBATU
          </h2>
          <p className="mt-3 leading-6 text-gray-500">
            Kelola konten website organisasi dengan cepat dan rapi.
          </p>
        </Link>

        <nav className="mt-10 space-y-3">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className={`block rounded-2xl px-4 py-4 transition ${
                isActive(menu.href)
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-gray-50 text-gray-800 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              <p className="font-bold">{menu.label}</p>
              <p
                className={`mt-1 text-xs ${
                  isActive(menu.href) ? "text-green-50" : "text-gray-500"
                }`}
              >
                {menu.description}
              </p>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}
