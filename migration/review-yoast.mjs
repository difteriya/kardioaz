// Content-based Yoast review: snapshot, preview (default), or explicit apply.
// Only the three Yoast fields are writable; article copy, URLs and status stay intact.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const KEYS = ["_yoast_wpseo_title", "_yoast_wpseo_metadesc", "_yoast_wpseo_focuskw"];
const BASE = "https://cms.kardio.az/wp-json/wp/v2";
const DIR = path.resolve(".local/seo-review/2026-10-20");
const env = fs.readFileSync("web/.env.local", "utf8");
const value = (key) => {
  const line = env.split(/\r?\n/).find((s) => s.startsWith(`${key}=`));
  return line?.slice(key.length + 1).trim().replace(/^['"]|['"]$/g, "") ?? "";
};
const user = value("WP_MIGRATE_USER");
const password = value("WP_MIGRATE_APP_PASSWORD").replace(/\s+/g, "");
if (!user || !password) throw new Error("CMS credentials missing");
const auth = `Basic ${Buffer.from(`${user}:${password}`).toString("base64")}`;
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex");
const meta = (post) => Object.fromEntries(KEYS.map((k) => [k, String(post.meta?.[k] ?? "")]));
const copy = (post) => JSON.stringify({ title: post.title?.raw, content: post.content?.raw, excerpt: post.excerpt?.raw, slug: post.slug, status: post.status, categories: post.categories });
async function request(route, body) {
  const r = await fetch(`${BASE}${route}`, {
    method: body ? "POST" : "GET",
    headers: { "X-WP-Auth": auth, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000),
  });
  if (!r.ok) throw new Error(`CMS HTTP ${r.status} on ${route.split("?")[0]}`);
  return { data: await r.json(), pages: Number(r.headers.get("X-WP-TotalPages") ?? 1) };
}
const [mode = "preview", specFile = "content-drafts/yoast-review-2026-10-20.json"] = process.argv.slice(2);
fs.mkdirSync(DIR, { recursive: true });
if (mode === "snapshot") {
  const dest = path.join(DIR, "before.json");
  if (fs.existsSync(dest)) throw new Error("Snapshot exists; refusing to overwrite original");
  const posts = [];
  for (let page = 1;; page++) {
    const { data, pages } = await request(`/posts?context=edit&status=any&per_page=100&page=${page}&_fields=id,slug,status,title,content,excerpt,categories,modified,meta,yoast_head_json`);
    for (const p of data) posts.push({ ...p, meta: meta(p), copyHash: hash(copy(p)) });
    if (page >= pages) break;
  }
  fs.writeFileSync(dest, JSON.stringify({ fetchedAt: new Date().toISOString(), posts }, null, 2), { flag: "wx" });
  console.log(`Snapshot: ${posts.length} posts → ${path.relative(process.cwd(), dest)}`);
} else if (["preview", "apply"].includes(mode)) {
  const { posts } = JSON.parse(fs.readFileSync(path.join(DIR, "before.json"), "utf8"));
  const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
  const seen = new Set();
  // Validate the entire specification before any writes.
  for (const s of spec) {
    if (seen.has(s.id)) throw new Error(`Duplicate id ${s.id}`);
    seen.add(s.id);
    const p = posts.find((p) => p.id === s.id);
    if (!p || p.slug !== s.slug) throw new Error(`Snapshot mismatch ${s.id}`);
    if (Object.keys(s.after).sort().join() !== [...KEYS].sort().join()) throw new Error(`Unexpected meta fields ${s.id}`);
    for (const k of KEYS) if (typeof s.after[k] !== "string" || !s.after[k].trim()) throw new Error(`Empty field ${s.id}`);
    if ([...s.after[KEYS[0]]].length > 60 || [...s.after[KEYS[1]]].length > 155) throw new Error(`Editorial length target exceeded ${s.id}`);
  }
  for (const s of spec) {
    const original = posts.find((p) => p.id === s.id);
    const { data: current } = await request(`/posts/${s.id}?context=edit`);
    if (hash(copy(current)) !== original.copyHash) throw new Error(`Article changed since review: ${s.id}; stop and reread`);
    const currentMeta = meta(current);
    if (KEYS.every((k) => currentMeta[k] === s.after[k])) { console.log(`UNCHANGED ${s.id}`); continue; }
    if (!KEYS.every((k) => currentMeta[k] === original.meta[k])) throw new Error(`Concurrent meta edit: ${s.id}; stop`);
    if (mode === "preview") { console.log(`READY ${s.id} ${s.slug}`); continue; }
    // Save the precise pre-write fields before the first mutation.
    const backup = path.join(DIR, `${s.id}-before-write.json`);
    if (!fs.existsSync(backup)) fs.writeFileSync(backup, JSON.stringify({ id: current.id, slug: current.slug, meta: currentMeta, copyHash: original.copyHash }, null, 2), { flag: "wx" });
    await request(`/posts/${s.id}`, { meta: s.after });
    const { data: verified } = await request(`/posts/${s.id}?context=edit`);
    if (!KEYS.every((k) => meta(verified)[k] === s.after[k]) || hash(copy(verified)) !== original.copyHash) throw new Error(`Read-back failed ${s.id}; stop and inspect backup`);
    fs.appendFileSync(path.join(DIR, "applied.jsonl"), JSON.stringify({ id: s.id, at: new Date().toISOString(), meta: s.after }) + "\n");
    console.log(`VERIFIED ${s.id}`);
  }
} else throw new Error("Use snapshot, preview or apply");
