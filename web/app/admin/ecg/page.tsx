import Link from "next/link";
import { isAdmin } from "@/lib/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { EcgDelete } from "@/components/ecg-delete";
export const dynamic = "force-dynamic";
export const metadata = { title: "Kardioqrammalar", robots: { index: false, follow: false } };
export default async function EcgAdmin() {
  if (!await isAdmin()) return <div className="mx-auto max-w-6xl p-8"><Link href="/admin">Admin panelində daxil olun</Link></div>;
  const { data, error } = await createAdminClient().from("ecg_submissions").select("id,full_name,email,phone,created_at,expires_at,mail_state").eq("upload_state","ready").gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(100);
  return <div className="mx-auto max-w-6xl p-8"><Link href="/admin">← Admin</Link><h1 className="my-6 text-3xl">Kardioqrammalar</h1><p className="mb-6">7 günlük şəxsi saxlama. Fayl yalnız yükləmə kimi açılır. Email statusu SMTP qəbulunu göstərir, inbox çatdırılmasını təsdiqləmir.</p>{error ? <p role="alert">Məlumatlar yüklənmədi. Miqrasiyanı yoxlayın.</p> : !data?.length ? <p>Müraciət yoxdur.</p> : data.map(row => <article key={row.id} className="card mb-4 space-y-2 p-5"><h2 className="text-xl">{row.full_name}</h2><p>{row.email} · {row.phone || "Telefon yoxdur"}</p><p>Göndərilib: {new Date(row.created_at).toLocaleString("az-AZ", { timeZone: "Asia/Baku" })} · Silinmə: {new Date(row.expires_at).toLocaleString("az-AZ", { timeZone: "Asia/Baku" })}</p><p>Email: {row.mail_state}</p><a className="text-teal underline" href={`/api/admin/ecg/${row.id}`}>Faylı yüklə</a><EcgDelete id={row.id} /></article>)}</div>;
}
