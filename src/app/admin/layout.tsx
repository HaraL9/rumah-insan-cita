import type { ReactNode } from "react";
import AdminGuard from "@/components/AdminGuard";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">
        <AdminSidebar />

        <div className="min-h-screen pt-20 md:pl-80 md:pt-0">
          <main className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
