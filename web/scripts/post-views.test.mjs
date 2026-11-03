import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../app/api/post-views/route.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function setup({ post = { wpId: 6182 }, data = 42, error = null, fail = false } = {}) {
  const calls = [];
  const exports = {};
  const dependencies = {
    "next/server": { NextResponse: class extends Response {
      static json(body, init) { return Response.json(body, init); }
    } },
    "@/lib/content": { content: { async getPost(slug) {
      calls.push(["post", slug]);
      if (fail) throw new Error("CMS offline");
      return post;
    } } },
    "@/lib/supabase/admin": { createAdminClient: () => ({ async rpc(name, args) {
      calls.push([name, args]);
      return { data, error };
    } }) },
  };
  vm.runInNewContext(compiled, {
    exports, URL, Response,
    process: { env: { NEXT_PUBLIC_APP_URL: "https://kardio.az" } },
    require: name => dependencies[name] ?? require(name),
  });
  const request = (query = "slug=hipertoniya", origin = "https://kardio.az", userAgent = "Mozilla/5.0", site = "same-origin") =>
    exports.POST(new Request(`https://kardio.az/api/post-views?${query}`, {
      method: "POST", headers: { origin, "user-agent": userAgent, "sec-fetch-site": site },
    }));
  return { request, calls };
}

test("increments the published WordPress ID and returns an uncached total", async () => {
  const { request, calls } = setup();
  const response = await request();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { views: 42 });
  assert.equal(calls[1][0], "increment_post_views");
  assert.equal(calls[1][1].target_post_id, 6182);
});

test("rejects cross-origin requests before contacting CMS or database", async () => {
  const { request, calls } = setup();
  assert.equal((await request(undefined, "https://other.test")).status, 403);
  assert.equal((await request(undefined, undefined, undefined, "cross-site")).status, 403);
  assert.equal(calls.length, 0);
});

test("rejects missing, oversized and malformed slugs", async () => {
  const { request, calls } = setup();
  for (const query of ["", "slug=", "slug=a%26status=private", "slug=a%2Fb", `slug=${"a".repeat(251)}`]) {
    assert.equal((await request(query)).status, 400);
  }
  assert.equal(calls.length, 0);
});

test("recognized bots do not create visits", async () => {
  const { request, calls } = setup();
  assert.equal((await request(undefined, undefined, "Googlebot")).status, 204);
  assert.equal(calls.length, 0);
});

test("unknown posts and mock posts never create counter rows", async () => {
  for (const post of [null, {}]) {
    const { request, calls } = setup({ post });
    assert.equal((await request()).status, 404);
    assert.equal(calls.length, 1);
  }
});

test("CMS and database failures never report a false count", async () => {
  for (const options of [{ fail: true }, { error: { message: "missing migration" } }, { data: null }, { data: 0 }, { data: "invalid" }]) {
    const { request } = setup(options);
    assert.equal((await request()).status, 503);
  }
});
