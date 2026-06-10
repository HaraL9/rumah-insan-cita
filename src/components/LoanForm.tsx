"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type LoanFormProps = {
  bookId: string;
  bookTitle: string;
  onBackToBooks?: () => void;
};

type SubmittedData = {
  name: string;
  email: string;
  phone: string;
  loanDate: string;
  returnDate: string;
};

export default function LoanForm({
  bookId,
  bookTitle,
  onBackToBooks,
}: LoanFormProps) {
  const router = useRouter();

  const [borrowerName, setBorrowerName] = useState("");
  const [borrowerEmail, setBorrowerEmail] = useState("");
  const [borrowerPhone, setBorrowerPhone] = useState("");
  const [loanDate, setLoanDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(
    null,
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const savedData: SubmittedData = {
      name: borrowerName,
      email: borrowerEmail,
      phone: borrowerPhone,
      loanDate,
      returnDate,
    };

    const { error } = await supabase.from("book_loans").insert([
      {
        book_id: bookId,
        borrower_name: borrowerName,
        borrower_email: borrowerEmail,
        borrower_phone: borrowerPhone,
        loan_date: loanDate,
        return_date: returnDate || null,
        note: note || null,
        status: "pending",
      },
    ]);

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setSubmittedData(savedData);
    setShowSuccessAlert(true);

    setBorrowerName("");
    setBorrowerEmail("");
    setBorrowerPhone("");
    setLoanDate("");
    setReturnDate("");
    setNote("");
    setLoading(false);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-[1.5rem] border border-gray-200 bg-white p-4 shadow-sm md:p-5"
      >
        <div className="mb-4">
          <p className="text-sm font-bold text-green-600">Data Peminjam</p>
          <h3 className="mt-1 text-2xl font-black text-gray-950">
            Ajukan Peminjaman
          </h3>
          <p className="mt-1 text-sm leading-6 text-gray-500">
            Isi data dengan benar. Status awal akan masuk sebagai menunggu.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="text-sm font-bold text-gray-800">
              Nama Peminjam
            </span>
            <input
              type="text"
              value={borrowerName}
              onChange={(e) => setBorrowerName(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
              placeholder="Nama lengkap"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-gray-800">Email</span>
            <input
              type="email"
              value={borrowerEmail}
              onChange={(e) => setBorrowerEmail(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
              placeholder="email@gmail.com"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-gray-800">Nomor HP</span>
            <input
              type="text"
              value={borrowerPhone}
              onChange={(e) => setBorrowerPhone(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
              placeholder="08xxxxxxxxxx"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-gray-800">
              Tanggal Pinjam
            </span>
            <input
              type="date"
              value={loanDate}
              onChange={(e) => setLoanDate(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-gray-800">
              Tanggal Kembali
            </span>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-bold text-gray-800">
              Catatan Opsional
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-950 outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
              placeholder="Contoh: untuk tugas atau keperluan membaca"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-2xl bg-green-600 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {loading ? "Mengirim Pengajuan..." : "Kirim Pengajuan"}
        </button>
      </form>

      {showSuccessAlert && submittedData && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-950/80 px-4 backdrop-blur-md">
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="absolute left-0 top-0 h-2 w-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-700" />

            <div className="p-6 text-center md:p-8">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-3xl font-black text-white shadow-lg">
                  ✓
                </div>
              </div>

              <p className="mt-5 font-bold text-green-600">
                Pengajuan Berhasil Dikirim
              </p>

              <h2 className="mt-2 text-2xl font-black text-gray-950 md:text-3xl">
                Terima kasih, {submittedData.name}!
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
                Pengajuan peminjaman buku sudah masuk ke sistem. Silakan
                menunggu konfirmasi dari admin.
              </p>

              <div className="mt-6 rounded-3xl bg-gray-50 p-5 text-left">
                <div className="grid gap-3 text-sm text-gray-700">
                  <div>
                    <p className="font-bold text-gray-950">Judul Buku</p>
                    <p className="mt-1">{bookTitle}</p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="font-bold text-gray-950">Tanggal Pinjam</p>
                      <p className="mt-1">{submittedData.loanDate}</p>
                    </div>

                    <div>
                      <p className="font-bold text-gray-950">Tanggal Kembali</p>
                      <p className="mt-1">
                        {submittedData.returnDate || "Belum ditentukan"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-bold text-gray-950">Status</p>
                    <p className="mt-1 inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
                      Menunggu Konfirmasi
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => setShowSuccessAlert(false)}
                  className="rounded-2xl bg-green-600 px-5 py-3 font-bold text-white hover:bg-green-700"
                >
                  Tutup Notifikasi
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowSuccessAlert(false);

                    if (onBackToBooks) {
                      onBackToBooks();
                      return;
                    }

                    router.push("/buku");
                  }}
                  className="rounded-2xl border border-gray-300 px-5 py-3 font-bold text-gray-700 hover:bg-gray-100"
                >
                  Kembali ke Daftar Buku
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
