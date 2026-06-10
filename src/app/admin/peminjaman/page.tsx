import AdminLoanTable from "@/components/AdminLoanTable";

export default function AdminPeminjamanPage() {
  return (
    <section>
      <div className="mb-8 rounded-[2rem] bg-gradient-to-br from-gray-950 via-green-950 to-black p-8 text-white shadow-sm">
        <p className="font-bold text-green-300">Dashboard Admin</p>

        <h1 className="mt-3 text-3xl font-black md:text-5xl">
          Data Peminjaman Buku
        </h1>

        <p className="mt-4 max-w-3xl leading-8 text-gray-300">
          Kelola pengajuan peminjaman buku, ubah status peminjaman, dan siapkan
          notifikasi email untuk peminjam ketika pengajuan disetujui.
        </p>
      </div>

      <AdminLoanTable />
    </section>
  );
}