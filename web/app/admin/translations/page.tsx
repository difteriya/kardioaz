import Link from "next/link";
import { isAdmin } from "@/lib/admin-auth";
import { TranslationAdmin } from "@/components/translation-admin";
export const metadata = { title: "Tərcümələr", robots: { index: false, follow: false } };
export default async function TranslationsPage() {
  if (!await isAdmin()) return <Link href="/admin">Admin panelində daxil olun</Link>;
  return <div className="mx-auto max-w-5xl px-5 py-12"><Link href="/admin">← Admin</Link><h1 className="my-6 text-3xl">Tərcümələrin idarəsi</h1><TranslationAdmin /></div>;
}
