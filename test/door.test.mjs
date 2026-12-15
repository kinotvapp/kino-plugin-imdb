import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setupKino } from "./helpers.mjs";
import { parseProvides, validateInput, validateOutput } from "../sdk/protocol.mjs";

await setupKino({ fixture: "door" });
const d = await import("../src/door.js");
const manifest = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8"));
const door = parseProvides(manifest.provides)[0];

async function check(call, arg) {
  assert.ok(validateInput(door.calls[call].input, door.types, arg).ok, "input");
  const out = await d["proto_imdb_" + call](arg);
  const v = validateOutput(door.calls[call].output, door.types, out);
  assert.ok(v.ok, v.message); // types and <= 64 KB
  return out;
}

// Wraps kino.fetch to count calls and collect timeouts.
async function spy(fn) {
  const real = globalThis.kino;
  const seen = { fetches: 0, timeouts: [] };
  globalThis.kino = { ...real, fetch: (u, init) => { seen.fetches++; seen.timeouts.push(init.timeoutMs); return real.fetch(u, init); } };
  try { await fn(); } finally { globalThis.kino = real; }
  return seen;
}

test("title de Matrix", async () => {
  const t = await check("title", { id: "tt0133093" });
  assert.ok(t);
  assert.equal(t.kind, "movie");
  assert.equal(t.year, 1999);
  assert.ok(t.rating > 0);
  assert.ok(t.poster.startsWith("https://"));
  assert.ok(t.directors.length > 0);
  assert.ok(t.trailerId.startsWith("vi"));
});

test("title de una serie", async () => {
  assert.equal((await check("title", { id: "tt0903747" })).kind, "series");
});

test("title desconocido es null", async () => {
  assert.equal(await check("title", { id: "tt99999999" }), null);
  assert.deepEqual(await check("cast", { id: "tt99999999" }), []);
});

test("id inválido lanza", async () => {
  await assert.rejects(d.proto_imdb_title({ id: "603" }));
  await assert.rejects(d.proto_imdb_title({ id: "nm0000206" }));
});

test("cast de Matrix", async () => {
  const c = await check("cast", { id: "tt0133093" });
  assert.equal(c[0].name, "Keanu Reeves");
  assert.ok(c[0].id.startsWith("nm"));
  assert.ok(c.length >= 1 && c.length <= 20);
  assert.ok(c.some((p) => p.character));
});

test("search matrix 1999", async () => {
  const r = await check("search", { q: "matrix", year: 1999 });
  assert.ok(r.length > 0 && r.length <= 20);
  assert.ok(r.every((t) => t.year === 1999 && /^tt\d+$/.test(t.id)));
  assert.equal(r[0].id, "tt0133093");
});

test("search en blanco", async () => {
  let out;
  const s = await spy(async () => { out = await check("search", { q: "  " }); });
  assert.deepEqual(out, []);
  assert.equal(s.fetches, 0);
});

test("timeouts <= 4500", async () => {
  const s = await spy(async () => { await d.proto_imdb_title({ id: "tt0133093" }); await d.proto_imdb_search({ q: "matrix", year: 1999 }); });
  assert.ok(s.timeouts.length > 0 && s.timeouts.every((t) => t <= 4500), String(s.timeouts));
});
