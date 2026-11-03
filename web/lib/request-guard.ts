import "server-only";
import { createHmac } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export function sameOrigin(req: Request) {
  const expected = new URL(process.env.NEXT_PUBLIC_APP_URL || req.url).origin;
  return req.headers.get("origin") === expected;
}
// Persistent, atomic database buckets, shared across Passenger workers.
export async function consumeLimit(req: Request, scope: string, limit: number, seconds: number, identity?: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return false;
  // Configure the reverse proxy to overwrite x-real-ip; never trust client x-forwarded-for.
  const ip = process.env.TRUST_PROXY_IP === "true" ? req.headers.get("x-real-ip") || "unknown" : "shared";
  const key = createHmac("sha256", secret).update(`${scope}:${identity ?? ip}`).digest("hex");
  const { data, error } = await createAdminClient().rpc("consume_request_limit", { bucket_key: key, max_hits: limit, window_seconds: seconds });
  return !error && data === true;
}
