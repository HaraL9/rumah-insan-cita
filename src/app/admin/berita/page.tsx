import AdminNewsManager from "@/components/AdminNewsManager";

export default function AdminBeritaPage() {
  return (
    <section>
      <div className="mb-8 rounded-[2rem] bg-gradient-to-br from-gray-950 via-green-950 to-black p-8 text-white shadow-sm">
        <p className="font-bold text-green-300">Dashboard Admin</p>

        <h1 className="mt-3 text-3xl font-black md:text-5xl">
          Kelola Berita
        </h1>

        <p className="mt-4 max-w-3xl leading-8 text-gray-300">
          Tambahkan, edit, hapus, publish, dan upload gambar berita organisasi
          dengan tampilan yang rapi.
        </p>
      </div>

      <AdminNewsManager />
    </section>
  );
}