import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { consumeLimit, sameOrigin } from "@/lib/request-guard";
import { ECG_BUCKET, ECG_CONSENT, ecgEnabled } from "@/lib/ecg";
import { ECG_MAX_BYTES, validateEcgFile } from "@/lib/ecg-validation";
import { sendEcgNotice } from "@/lib/email";
import { scanEcg } from "@/lib/ecg-scan";
import { validateEcgStructure } from "@/lib/ecg-structure";

export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!ecgEnabled()) return NextResponse.json({ error: "Göndəriş hələ aktiv deyil. Əlaqə nömrəsi ilə müraciət edin." }, { status: 503 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "İcazəsiz sorğu." }, { status: 403 });
  if (!await consumeLimit(req, "ecg-ip", 5, 3600)) return NextResponse.json({ error: "Çox sayda sorğu. Bir saat sonra yenidən sınayın." }, { status: 429 });
  // Bound the stream even if Content-Length is missing or forged.
  const max = ECG_MAX_BYTES + 64 * 1024;
  if (Number(req.headers.get("content-length")) > max) return NextResponse.json({ error: "Fayl 5 MB-dan böyükdür." }, { status: 413 });
  try {
    const reader = req.body?.getReader(); if (!reader) throw new Error("Boş göndəriş.");
    const chunks: Uint8Array[] = []; let size = 0;
    while (true) { const part = await reader.read(); if (part.done) break; size += part.value.length; if (size > max) { await reader.cancel(); throw new Error("Göndəriş 5 MB limitini aşır."); } chunks.push(part.value); }
    const body = Buffer.concat(chunks);
    const form = await new Response(body, { headers: { "content-type": req.headers.get("content-type") || "" } }).formData();
    const fullName = String(form.get("name") || "").trim(), email = String(form.get("email") || "").trim().toLowerCase(), phone = String(form.get("phone") || "").trim();
    if (fullName.length < 2 || fullName.length > 100 || /[\p{Cc}\p{Cf}]/u.test(fullName)) throw new Error("Ad 2–100 simvol olmalıdır.");
    if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) throw new Error("Düzgün email daxil edin.");
    if (phone && !/^\+?[0-9 ()-]{7,25}$/.test(phone)) throw new Error("Telefon nömrəsini yoxlayın.");
    if (form.get("consent") !== ECG_CONSENT || form.get("website")) throw new Error("Razılığı təsdiqləyin.");
    const files = form.getAll("file");
    if (files.length !== 1 || !(files[0] instanceof File)) throw new Error("Yalnız bir fayl göndərin.");
    const file = files[0], bytes = Buffer.from(await file.arrayBuffer());
    const mime = validateEcgFile(bytes, file.name, file.type);
    await scanEcg(bytes);
    await validateEcgStructure(bytes,mime);
    if (!await consumeLimit(req, "ecg-email", 3, 86400, email)) return NextResponse.json({ error: "Bu email üçün günlük limitə çatılıb." }, { status: 429 });
    const id = randomUUID(), path = `${id}/ecg.${mime === "application/pdf" ? "pdf" : mime === "image/png" ? "png" : "jpg"}`;
    const db = createAdminClient();
    // Reserve metadata first: cleanup can recover even when upload/worker fails.
    const row = await db.from("ecg_submissions").insert({ id, full_name: fullName, email, phone: phone || null, object_path: path, mime_type: mime, size_bytes: bytes.length, consent_version: ECG_CONSENT });
    if (row.error) return NextResponse.json({ error: "Göndəriş saxlanmadı. Sonra yenidən sınayın." }, { status: 503 });
    const stored = await db.storage.from(ECG_BUCKET).upload(path, bytes, { contentType: mime, upsert: false });
    if (stored.error) { return NextResponse.json({ error: "Fayl saxlanmadı. Yenidən sınayın." }, { status: 503 }); }
    const ready = await db.from("ecg_submissions").update({ upload_state: "ready" }).eq("id",id);
    if (ready.error) return NextResponse.json({ error: "Göndərişin vəziyyəti təsdiqlənmədi. Əlaqə nömrəsi ilə dəqiqləşdirin." }, { status: 503 });
    let sent = false;
    try { await sendEcgNotice(); sent = true; } catch { /* No patient data or SMTP response in logs. Admin queue retains the request. */ }
    await db.from("ecg_submissions").update({ mail_state: sent ? "sent" : "failed", mail_attempted_at: new Date().toISOString() }).eq("id", id);
    return NextResponse.json({ ok: true, message: sent ? "Göndəriş qəbul edildi və həkimə bildiriş göndərildi. Bu, təcili yardım xidməti deyil." : "Göndəriş qəbul edildi və admin paneldədir. Email bildirişi çatdırılmadı; təkrar fayl göndərməyin." }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) { return NextResponse.json({ error: e instanceof Error && e.message.length < 180 ? e.message : "Göndərişi yoxlayıb yenidən sınayın." }, { status: 400 }); }
}
