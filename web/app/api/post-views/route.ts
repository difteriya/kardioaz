import { NextResponse } from "next/server";
import { content } from "@/lib/content";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const headers = { "Cache-Control": "no-store" };
const BOT = /bot|crawler|spider|crawling|headless|preview|lighthouse/i;

export async function POST(req: Request) {
  const expectedOrigin = new URL(process.env.NEXT_PUBLIC_APP_URL || req.url).origin;
  if (req.headers.get("origin") !== expectedOrigin || req.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "İcazəsiz sorğu." }, { status: 403, headers });
  }
  // The request has no body. A slug identifies a published CMS post; arbitrary
  // numeric IDs must never create counter rows.
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug || slug.length > 250 || /[\s/?#&\p{Cc}]/u.test(slug)) {
    return NextResponse.json({ error: "Yazı tapılmadı." }, { status: 400, headers });
  }
  if (BOT.test(req.headers.get("user-agent") || "")) {
    return new NextResponse(null, { status: 204, headers });
  }

  try {
    const post = await content.getPost(slug);
    if (!post?.wpId) {
      return NextResponse.json({ error: "Yazı tapılmadı." }, { status: 404, headers });
    }
    const { data, error } = await createAdminClient().rpc("increment_post_views", {
      target_post_id: post.wpId,
    });
    const views = Number(data);
    if (error || data === null || !Number.isSafeInteger(views) || views < 1) {
      return NextResponse.json({ error: "Sayğac əlçatan deyil." }, { status: 503, headers });
    }
    return NextResponse.json({ views }, { headers });
  } catch {
    return NextResponse.json({ error: "Sayğac əlçatan deyil." }, { status: 503, headers });
  }
}
