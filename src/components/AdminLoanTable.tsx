"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type LoanStatus = "pending" | "approved" | "rejected" | "returned";

type BookData = {
  title: string;
  author: string | null;
};

type BookRelation = BookData | BookData[] | null;

type Loan = {
  id: string;
  borrower_name: string;
  borrower_email: string;
  borrower_phone: string | null;
  loan_date: string;
  return_date: string | null;
  status: LoanStatus;
  note: string | null;
  created_at: string;
  books: BookData | null;
};

type LoanFromSupabase = Omit<Loan, "books"> & {
  books: BookRelation;
};

const statusOptions: LoanStatus[] = [
  "pending",
  "approved",
  "rejected",
  "returned",
];

function getStatusLabel(status: LoanStatus) {
  if (status === "approved") return "Disetujui";
  if (status === "rejected") return "Ditolak";
  if (status === "returned") return "Dikembalikan";
  return "Menunggu";
}

function getStatusStyle(status: LoanStatus) {
  if (status === "approved") return "bg-green-100 text-green-700";
  if (status === "rejected") return "bg-red-100 text-red-700";
  if (status === "returned") return "bg-blue-100 text-blue-700";
  return "bg-yellow-100 text-yellow-700";
}

function formatDate(dateString: string | null) {
  if (!dateString) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

function openApprovalEmail(loan: Loan) {
  const subject = `Pengajuan Peminjaman Buku Disetujui - ${loan.books?.title || "Buku"}`;

  const body = `
Halo ${loan.borrower_name},

Pengajuan peminjaman buku Anda telah DISETUJUI oleh admin.

Berikut detail peminjaman Anda:

Nama Peminjam: ${loan.borrower_name}
Email: ${loan.borrower_email}
Nomor HP: ${loan.borrower_phone || "-"}

Judul Buku: ${loan.books?.title || "Buku tidak ditemukan"}
Penulis: ${loan.books?.author || "-"}

Tanggal Pinjam: ${formatDate(loan.loan_date)}
Tanggal Kembali: ${formatDate(loan.return_date)}
Status: Disetujui

Catatan Pengajuan:
${loan.note || "-"}

Silakan mengambil buku sesuai ketentuan organisasi.

Terima kasih.
Admin Organisasi Kita
`.trim();

  const mailtoUrl = `mailto:${loan.borrower_email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
}

export default function AdminLoanTable() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  async function fetchLoans() {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("book_loans")
      .select(
        `
        id,
        borrower_name,
        borrower_email,
        borrower_phone,
        loan_date,
        return_date,
        status,
        note,
        created_at,
        books (
          title,
          author
        )
      `,
      )
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    const normalizedLoans: Loan[] = ((data || []) as LoanFromSupabase[]).map(
      (loan) => {
        const bookData = Array.isArray(loan.books)
          ? loan.books[0] ?? null
          : loan.books;

        return {
          ...loan,
          books: bookData,
        };
      },
    );

    setLoans(normalizedLoans);
    setLoading(false);
  }

  async function updateLoanStatus(loan: Loan, status: LoanStatus) {
    setUpdatingId(loan.id);
    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase
      .from("book_loans")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", loan.id);

    if (error) {
      setErrorMessage(error.message);
      setUpdatingId("");
      return;
    }

    const updatedLoan: Loan = {
      ...loan,
      status,
    };

    setLoans((currentLoans) =>
      currentLoans.map((item) => (item.id === loan.id ? updatedLoan : item)),
    );

    setUpdatingId("");

    if (status === "approved") {
      setSuccessMessage(
        "Status peminjaman berhasil disetujui. Email notifikasi sedang disiapkan.",
      );

      setTimeout(() => {
        openApprovalEmail(updatedLoan);
      }, 400);

      return;
    }

    setSuccessMessage("Status peminjaman berhasil diperbarui.");
  }

  useEffect(() => {
    fetchLoans();
  }, []);

  const summary = useMemo(() => {
    return {
      total: loans.length,
      pending: loans.filter((loan) => loan.status === "pending").length,
      approved: loans.filter((loan) => loan.status === "approved").length,
      returned: loans.filter((loan) => loan.status === "returned").length,
    };
  }, [loans]);

  if (loading) {
    return (
      <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-gray-600">Memuat data peminjaman...</p>
      </div>
    );
  }

  if (errorMessage && loans.length === 0) {
    return (
      <div className="rounded-[2rem] border border-red-200 bg-red-50 p-6 text-red-700">
        <p className="font-bold">Gagal memuat data peminjaman.</p>
        <p className="mt-2 text-sm">{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-4">
        <div className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Total Pengajuan</p>
          <p className="mt-3 text-4xl font-black text-gray-950">
            {summary.total}
          </p>
        </div>

        <div className="rounded-[2rem] border border-yellow-200 bg-yellow-50 p-6 shadow-sm">
          <p className="text-sm font-bold text-yellow-700">Menunggu</p>
          <p className="mt-3 text-4xl font-black text-yellow-700">
            {summary.pending}
          </p>
        </div>

        <div className="rounded-[2rem] border border-green-200 bg-green-50 p-6 shadow-sm">
          <p className="text-sm font-bold text-green-700">Disetujui</p>
          <p className="mt-3 text-4xl font-black text-green-700">
            {summary.approved}
          </p>
        </div>

        <div className="rounded-[2rem] border border-blue-200 bg-blue-50 p-6 shadow-sm">
          <p className="text-sm font-bold text-blue-700">Dikembalikan</p>
          <p className="mt-3 text-4xl font-black text-blue-700">
            {summary.returned}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold text-green-600">
            Manajemen Peminjaman
          </p>
          <h2 className="mt-1 text-2xl font-black text-gray-950">
            Daftar Pengajuan
          </h2>
          <p className="mt-2 text-gray-600">
            Ubah status peminjaman. Jika status menjadi Disetujui, sistem akan
            menyiapkan email notifikasi untuk peminjam.
          </p>
        </div>

        <button
          onClick={fetchLoans}
          className="rounded-2xl bg-gray-950 px-6 py-3 font-bold text-white transition hover:bg-green-600"
        >
          Refresh Data
        </button>
      </div>

      {successMessage && (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4 font-medium text-green-700">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
          {errorMessage}
        </div>
      )}

      {loans.length === 0 ? (
        <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-black text-gray-950">
            Belum ada peminjaman
          </h2>
          <p className="mt-3 text-gray-600">
            Data peminjaman buku akan muncul setelah pengunjung mengisi form
            peminjaman.
          </p>
        </div>
      ) : (
        <div className="grid gap-5">
          {loans.map((loan) => (
            <div
              key={loan.id}
              className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr_0.8fr_auto] lg:items-start">
                <div>
                  <p className="text-sm font-bold text-green-600">Peminjam</p>

                  <h3 className="mt-2 text-2xl font-black text-gray-950">
                    {loan.borrower_name}
                  </h3>

                  <div className="mt-3 space-y-1 text-sm text-gray-600">
                    <p>{loan.borrower_email}</p>
                    <p>{loan.borrower_phone || "-"}</p>
                  </div>

                  {loan.note && (
                    <div className="mt-4 rounded-2xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                      <span className="font-bold text-gray-800">Catatan:</span>{" "}
                      {loan.note}
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm font-bold text-green-600">Buku</p>

                  <h3 className="mt-2 text-xl font-black leading-tight text-gray-950">
                    {loan.books?.title || "Buku tidak ditemukan"}
                  </h3>

                  <p className="mt-2 text-gray-600">
                    {loan.books?.author || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-green-600">Tanggal</p>

                  <div className="mt-3 rounded-2xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-500">Tanggal Pinjam</p>
                    <p className="mt-1 font-bold text-gray-950">
                      {formatDate(loan.loan_date)}
                    </p>

                    <p className="mt-4 text-sm text-gray-500">
                      Tanggal Kembali
                    </p>
                    <p className="mt-1 font-bold text-gray-950">
                      {formatDate(loan.return_date)}
                    </p>
                  </div>
                </div>

                <div className="min-w-[190px]">
                  <p className="text-sm font-bold text-green-600">Status</p>

                  <span
                    className={`mt-3 inline-block rounded-full px-4 py-2 text-sm font-bold ${getStatusStyle(
                      loan.status,
                    )}`}
                  >
                    {getStatusLabel(loan.status)}
                  </span>

                  <select
                    value={loan.status}
                    disabled={updatingId === loan.id}
                    onChange={(event) =>
                      updateLoanStatus(
                        loan,
                        event.target.value as LoanStatus,
                      )
                    }
                    className="mt-4 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100 disabled:bg-gray-100"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {getStatusLabel(status)}
                      </option>
                    ))}
                  </select>

                  {updatingId === loan.id && (
                    <p className="mt-2 text-xs font-medium text-gray-500">
                      Menyimpan perubahan...
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}