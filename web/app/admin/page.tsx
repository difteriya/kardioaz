import Link from "next/link";
import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin-panel";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <p className="eyebrow">Həkim paneli</p>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
        İdarəetmə
      </h1>
      <div className="mt-10">
        <nav className="mb-6 flex flex-wrap gap-5 text-teal"><Link href="/admin/ecg">Kardioqrammalar</Link><Link href="/admin/translations">Tərcümələr</Link></nav>
        <AdminPanel />
      </div>
    </div>
  );
}
