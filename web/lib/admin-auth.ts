import "server-only";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Demo-grade admin auth for the single doctor: a shared password (ADMIN_PASSWORD)
 * exchanged for an httpOnly cookie. For production this should move to Supabase
 * Auth with an admin role (PROJECT-PLAN.md §14.2 / §14.10).
 */
const COOKIE = "kardio_admin";

export async function isAdmin(): Promise<boolean> {
  // Local-only escape hatch for working without Supabase; never active in production builds.
  if (process.env.NODE_ENV === "development" && process.env.DEV_ADMIN_BYPASS === "1") return true;
  const store = await cookies();
  const val = store.get(COOKIE)?.value;
  if (!val || !/^[a-f0-9]{64}$/.test(val) || !process.env.ADMIN_PASSWORD) return false;
  const { data, error } = await createAdminClient().from("admin_sessions").select("id").eq("id", createHash("sha256").update(val).digest("hex")).eq("credential_version", createHash("sha256").update(process.env.ADMIN_PASSWORD).digest("hex")).gt("expires_at", new Date().toISOString()).maybeSingle();
  return !error && !!data;
}

export async function setAdminCookie(): Promise<void> {
  const store = await cookies();
  const token = randomBytes(32).toString("hex");
  const { error } = await createAdminClient().from("admin_sessions").insert({ id: createHash("sha256").update(token).digest("hex"), credential_version: createHash("sha256").update(process.env.ADMIN_PASSWORD!).digest("hex"), expires_at: new Date(Date.now() + 8 * 3600000).toISOString() });
  if (error) throw new Error("Admin session unavailable");
  store.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAdminCookie(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) await createAdminClient().from("admin_sessions").delete().eq("id", createHash("sha256").update(token).digest("hex"));
  store.delete(COOKIE);
}
