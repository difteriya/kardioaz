// Two-post editorial update. Preview is read-only; apply requires exact-copy
// clinical approval in a local, untracked file. No new posts or slug changes.
import fs from 'node:fs';
import crypto from 'node:crypto';

const DIR = '.local/seo-review/2026-10-21';
const SPEC = 'content-drafts/hypertension-update-2026-10-21.json';
const KEYS = ['_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_focuskw'];
const spec = JSON.parse(fs.readFileSync(SPEC, 'utf8'));
const before = JSON.parse(fs.readFileSync(`${DIR}/hypertension-before.json`, 'utf8')).posts;
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const meta = (p) => Object.fromEntries(KEYS.map((k) => [k, p.meta?.[k] || '']));
const editable = (p) => ({ title: p.title.raw, content: p.content.raw, excerpt: p.excerpt.raw, meta: meta(p) });
const unchanged = (p) => JSON.stringify({ slug: p.slug, status: p.status, categories: p.categories, featured_media: p.featured_media, date: p.date, author: p.author, comment_status: p.comment_status, ping_status: p.ping_status });
const env = fs.readFileSync('web/.env.local', 'utf8');
const val = (key) => env.split(/\r?\n/).find((s) => s.startsWith(`${key}=`))?.slice(key.length + 1).trim().replace(/^['"]|['"]$/g, '') || '';
const user = val('WP_MIGRATE_USER');
const pass = val('WP_MIGRATE_APP_PASSWORD').replace(/\s+/g, '');
if (!user || !pass) throw new Error('CMS credentials missing');
const auth = `Basic ${Buffer.from(`${user}:${pass}`).toString('base64')}`;
const mode = process.argv[2] || 'preview';
if (!['preview', 'apply'].includes(mode)) throw new Error('Use preview or apply');
if (spec.length !== 2 || spec.map((s) => s.id).sort().join() !== '6182,6706') throw new Error('Only the two reviewed posts are allowed');
const changes = spec.map((s) => {
  const p = before.find((p) => p.id === s.id);
  const content = fs.readFileSync(s.htmlFile, 'utf8');
  if (s.slug !== p.slug || content.includes('<h1') || content.includes('<script')) throw new Error(`Invalid content/slug ${s.id}`);
  if (Object.keys(s.meta).sort().join() !== [...KEYS].sort().join()) throw new Error('Unexpected meta fields');
  if ([...s.meta[KEYS[0]]].length > 60 || [...s.meta[KEYS[1]]].length > 155) throw new Error('Editorial length target exceeded');
  return { id: s.id, body: { title: s.title, content, excerpt: s.excerpt, meta: s.meta } };
});
const contentHash = sha(JSON.stringify(changes));
if (mode === 'apply') {
  const approval = JSON.parse(fs.readFileSync(`${DIR}/doctor-approval.json`, 'utf8'));
  if (approval.doctorReviewed !== true || approval.contentHash !== contentHash) throw new Error('Exact-copy doctor review is required');
}
async function request(id, body) {
  const r = await fetch(`https://cms.kardio.az/wp-json/wp/v2/posts/${id}${body ? '' : '?context=edit'}`, {
    method: body ? 'POST' : 'GET', headers: { 'X-WP-Auth': auth, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(30000),
  });
  if (!r.ok) throw new Error(`CMS HTTP ${r.status} on post ${id}`);
  return r.json();
}
// Validate both current posts before the first mutation.
for (const s of changes) {
  const p = before.find((p) => p.id === s.id);
  const current = await request(s.id);
  if (unchanged(current) !== unchanged(p)) throw new Error(`Protected fields changed ${s.id}`);
  const now = JSON.stringify(editable(current));
  if (now !== JSON.stringify(editable(p)) && now !== JSON.stringify(s.body)) throw new Error(`Concurrent edit ${s.id}; reread before proceeding`);
}
fs.writeFileSync(`${DIR}/prepared.json`, JSON.stringify({ contentHash, changes }, null, 2));
console.log(`PREPARED ${contentHash}`);
for (const s of changes) {
  if (mode === 'preview') { console.log(`READY ${s.id}`); continue; }
  const p = before.find((p) => p.id === s.id);
  const current = await request(s.id);
  if (unchanged(current) !== unchanged(p)) throw new Error(`Protected fields changed ${s.id}`);
  if (JSON.stringify(editable(current)) === JSON.stringify(s.body)) { console.log(`ALREADY_APPLIED ${s.id}`); continue; }
  if (JSON.stringify(editable(current)) !== JSON.stringify(editable(p))) throw new Error(`Concurrent edit ${s.id}`);
  await request(s.id, s.body);
  const after = await request(s.id);
  if (JSON.stringify(editable(after)) !== JSON.stringify(s.body) || unchanged(after) !== unchanged(p)) throw new Error(`Read-back mismatch ${s.id}`);
  fs.writeFileSync(`${DIR}/${s.id}-after.json`, JSON.stringify(after, null, 2));
  console.log(`VERIFIED ${s.id}`);
}
