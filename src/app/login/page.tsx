import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-950 via-green-950 to-black px-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <Link href="/" className="text-sm font-semibold text-green-600">
          ← Kembali ke Beranda
        </Link>

        <p className="mt-8 font-semibold text-green-600">Dashboard Admin</p>

        <h1 className="mt-3 text-3xl font-bold text-gray-900">Login Admin</h1>

        <p className="mt-3 text-gray-600">
          Masuk untuk mengelola berita, buku, peminjaman, dan karya tulis.
        </p>

        <LoginForm />
      </div>
    </main>
  );
}
