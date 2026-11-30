import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
export const ECG_BUCKET = "ecg-private";
export const ECG_CONSENT = "ecg-7-days-v1";
// Owner decision: without a virus scanner (clamscan) uploads are protected only by the strict type, content and
// structure checks in ecg-validation.ts and ecg-structure.ts. It must be switched on explicitly.
export const ecgAllowUnscanned = () => process.env.ECG_ALLOW_UNSCANNED === "true";
export function ecgEnabled() {
  return process.env.ECG_UPLOAD_ENABLED === "true" && (!!process.env.ECG_SCANNER_PATH || ecgAllowUnscanned()) && !!process.env.ECG_CLEANUP_SECRET && !!process.env.DOCTOR_EMAIL && !!process.env.SMTP_HOST;
}
export async function deleteEcg(id: string, path: string) {
  const db = createAdminClient();
  const { error } = await db.storage.from(ECG_BUCKET).remove([path]);
  if (error) throw new Error("Storage deletion failed");
  const removed = await db.from("ecg_submissions").delete().eq("id", id);
  if (removed.error) throw new Error("Record deletion failed");
}
export async function purgeEcg() {
  const db = createAdminClient();
  const { data, error } = await db.from("ecg_submissions").select("id,object_path").lte("expires_at", new Date().toISOString()).limit(100);
  if (error) throw new Error("ECG cleanup unavailable");
  for (const row of data || []) await deleteEcg(row.id, row.object_path);
  await db.from("admin_sessions").delete().lt("expires_at", new Date().toISOString());
  await db.from("request_limits").delete().lt("expires_at", new Date().toISOString());
}
