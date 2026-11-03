import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { sameOrigin } from "@/lib/request-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteEcg, ECG_BUCKET } from "@/lib/ecg";
async function record(id: string) {
  if (!/^[a-f0-9-]{36}$/.test(id)) return null;
  const { data, error } = await createAdminClient().from("ecg_submissions").select("id,object_path,mime_type,expires_at").eq("id", id).eq("upload_state","ready").maybeSingle();
  return error ? null : data;
}
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!await isAdmin()) return new NextResponse(null, { status: 401 });
  const row = await record((await ctx.params).id);
  if (!row || new Date(row.expires_at).getTime() <= Date.now()) return new NextResponse(null, { status: 404 });
  const { data, error } = await createAdminClient().storage.from(ECG_BUCKET).download(row.object_path);
  if (error || !data) return new NextResponse(null, { status: 503 });
  const ext = row.mime_type === "application/pdf" ? "pdf" : row.mime_type === "image/png" ? "png" : "jpg";
  return new NextResponse(data, { headers: { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="cardiogram.${ext}"`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "sandbox", "Referrer-Policy": "no-referrer" } });
}
export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req) || !await isAdmin()) return new NextResponse(null, { status: 403 });
  const row = await record((await ctx.params).id); if (!row) return new NextResponse(null, { status: 404 });
  try { await deleteEcg(row.id, row.object_path); return NextResponse.json({ ok: true }); } catch { return new NextResponse(null, { status: 503 }); }
}
