import { timingSafeEqual, createHash } from "node:crypto";
import { purgeEcg } from "@/lib/ecg";
export async function POST(req: Request) {
  const secret = process.env.ECG_CLEANUP_SECRET;
  if (!secret || !timingSafeEqual(createHash("sha256").update(req.headers.get("authorization") || "").digest(), createHash("sha256").update(`Bearer ${secret}`).digest())) return new Response(null, { status: 401 });
  try { await purgeEcg(); return Response.json({ ok: true }); } catch { return Response.json({ error: "Cleanup failed" }, { status: 503 }); }
}
