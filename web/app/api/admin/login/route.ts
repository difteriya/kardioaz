import { NextResponse } from "next/server";
import { setAdminCookie } from "@/lib/admin-auth";
import { consumeLimit, sameOrigin } from "@/lib/request-guard";
import { createHash, timingSafeEqual } from "node:crypto";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "İcazəsiz sorğu." }, { status: 403 });
  if (!await consumeLimit(req, "admin-login", 5, 900)) return NextResponse.json({ error: "Giriş müvəqqəti məhdudlaşdırılıb." }, { status: 429 });
  const { password } = await req.json().catch(() => ({})) as { password?: string };
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD təyin edilməyib (.env.local)." },
      { status: 500 },
    );
  }
  if (typeof password !== "string" || password.length > 1024 || !timingSafeEqual(createHash("sha256").update(password).digest(), createHash("sha256").update(expected).digest())) {
    return NextResponse.json({ error: "Yanlış parol." }, { status: 401 });
  }
  await setAdminCookie();
  return NextResponse.json({ ok: true });
}
