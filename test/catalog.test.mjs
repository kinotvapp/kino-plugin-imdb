import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkOutput } from "../sdk/contract.mjs";
import { setupKino } from "./helpers.mjs";

// Date-dependent queries (seasons, coming soon) must hit the same tape entries every day.
const RealDate = Date;
const FIXED = RealDate.parse("2026-12-15T12:00:00Z");
globalThis.Date = class extends RealDate {
  constructor(...a) { a.length ? super(...a) : super(FIXED); }
  static now() { return FIXED; }
};
after(() => { globalThis.Date = RealDate; });

const manifest = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8"));

await setupKino({ fixture: "catalog" });
const C = await import("../src/catalog.js");

const allTitled = (list) => { assert.ok(list.length > 0); for (const i of list) assert.ok(typeof i.title === "string" && i.title.trim(), `sin título: ${i.id}`); };

const rejectsCode = (p, code) => assert.rejects(p, (e) => e.code === code);

test("home: 4 filas en orden, ítems con open a la pantalla de título", async () => {
  const rows = await C.home();
  assert.deepEqual(rows.map((r) => r.id), ["popular", "boxoffice", "trailers", "comingsoon"]);
  for (const r of rows) {
    assert.equal(r.ref, `row:${r.id}`);
    assert.ok(r.items.length >= 1, r.id);
    allTitled(r.items);
    for (const it of r.items) {
      assert.match(it.ids.imdb, /^tt\d+$/);
      assert.equal(it.open.screen.args.route, "title");
      assert.equal(it.open.screen.args.params.id, it.id);
    }
  }
});

test("browse top250movies: 50+ ítems y el primero >= 8.5", async () => {
  const p = await C.browse("row:top250movies");
  assert.ok(p.items.length >= 50);
  allTitled(p.items);
  assert.ok(p.items[0].rating >= 8.5);
  assert.ok(p.next);
});

test("browse top250tv", async () => {
  const p = await C.browse("row:top250tv");
  assert.ok(p.items.length >= 50);
  allTitled(p.items);
  assert.equal(p.items[0].kind, "series");
});

test("browse genre:Horror pagina con cursor", async () => {
  const a = await C.browse("row:genre:Horror");
  assert.ok(a.next && a.items.length);
  allTitled(a.items);
  const b = await C.browse("row:genre:Horror", a.next);
  allTitled(b.items);
  const ids = new Set(a.items.map((i) => i.id));
  assert.ok(b.items.every((i) => !ids.has(i.id)));
});

test("browse de filas con ids hidratados: fanfavorites", async () => {
  const p = await C.browse("row:fanfavorites");
  allTitled(p.items);
});

test("browse de una fila inexistente: not_found", async () => {
  await rejectsCode(C.browse("row:nada"), "not_found");
});

test("categories: 20 géneros", async () => {
  const c = await C.categories();
  assert.equal(c.length, 20);
  assert.ok(c.every((x) => x.ref.startsWith("row:genre:")));
});

test("widget: 6 ítems", async () => {
  const w = await C.widget();
  assert.equal(w.items.length, 6);
  allTitled(w.items);
  assert.ok(w.items.every((i) => i.ref.startsWith("title:")));
});

test("seasonsOf de Juego de Tronos", async () => {
  assert.ok((await C.seasonsOf("tt0944947")).length >= 8);
});

test("seasonEpisodes temporada 1: 10 episodios con número y rating", async () => {
  const eps = await C.seasonEpisodes("tt0944947", "1");
  assert.equal(eps.length, 10);
  assert.ok(eps.every((e) => e.number >= 1 && e.rating > 0 && e.season === 1 && e.ref.startsWith("episode:tt")));
});

test("episodes: temporadas y episodios; una película es not_found", async () => {
  const r = await C.episodes("title:tt0944947");
  assert.ok(r.seasons.length >= 8);
  assert.ok(r.episodes.every((e) => e.season && e.number));
  assert.equal(r.seasons.filter((s) => s.current).length, 1);
  await rejectsCode(C.episodes("title:tt0133093"), "not_found");
});

test("home: una fila que falla se omite y las otras siguen", async () => {
  const real = globalThis.kino;
  const storage = { get: (k) => (k.startsWith("imdb.row.trailers") ? null : real.storage.get(k)), set: (...a) => real.storage.set(...a) };
  globalThis.kino = { ...real, storage, fetch: (url, init) => (/TopTrendingVideoTrailers/.test(JSON.stringify(init && init.body)) ? Promise.reject(new Error("boom")) : real.fetch(url, init)) };
  try {
    const rows = await C.home();
    assert.ok(rows.length >= 1 && rows.length < 4);
    assert.ok(!rows.some((r) => r.id === "trailers"));
  } finally { globalThis.kino = real; }
});

test("seasonsOf: ignora temporadas nulas y limita a 50", async () => {
  const real = globalThis.kino;
  const nodes = [null, { node: { season: null } }, ...Array.from({ length: 60 }, (_, i) => ({ node: { season: String(i + 1) } }))];
  const body = JSON.stringify({ data: { title: { episodes: { displayableSeasons: { edges: nodes } } } } });
  globalThis.kino = { ...real, fetch: async () => ({ ok: true, status: 200, json: () => JSON.parse(body) }) };
  try {
    const s = await C.seasonsOf("tt0000001");
    assert.equal(s.length, 50);
    assert.ok(!s.includes("undefined") && !s.includes("null"));
  } finally { globalThis.kino = real; }
});

test("checkOutput de Kino conserva los ítems de widget, browse y home (hosts de pósters declarados)", async () => {
  const w = checkOutput("widget", await C.widget(), manifest);
  assert.deepEqual(w.drops, []);
  assert.equal(w.value.items.length, 6);
  const b = checkOutput("browse", await C.browse("row:popular"), manifest);
  assert.deepEqual(b.drops, []);
  assert.ok(b.value.items.length >= 20);
  const h = checkOutput("home", await C.home(), manifest);
  assert.deepEqual(h.drops, []);
});

// Two chained requests share the 20 s budget: each step asks for at most 9 s (a single one keeps 15 s).
const withTimeouts = async (fn) => {
  const real = globalThis.kino;
  const seen = [];
  globalThis.kino = { ...real, storage: { get: () => null, set: () => {} }, fetch: (url, init) => { seen.push(init.timeoutMs); return real.fetch(url, init); } };
  try { await fn(); } finally { globalThis.kino = real; }
  return seen;
};

test("pasos encadenados de browse y episodes piden <= 9000 ms", async () => {
  for (const fn of [() => C.browse("row:genre:Horror"), () => C.browse("row:fanfavorites"), () => C.episodes("title:tt0944947")]) {
    const seen = await withTimeouts(fn);
    assert.ok(seen.length >= 2 && seen.every((ms) => ms <= 9000), JSON.stringify(seen));
  }
});

test("cached separa idioma y país en la clave", async () => {
  const keys = [];
  const real = globalThis.kino;
  globalThis.kino = { ...real, storage: { get: (k) => { keys.push(k); return null; }, set: () => {} } };
  try { await C.browse("row:fanfavorites"); } finally { globalThis.kino = real; }
  assert.ok(keys.some((k) => /^imdb\.list\.fanfavorites\|(es|en)\|[A-Z]{2}$/.test(k)), JSON.stringify(keys));
});

test("cached: si storage.set falla igual devuelve el dato", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, storage: { get: () => null, set: (k) => { if (/^imdb\.(list|row)\./.test(k)) throw new Error("quota"); } } };
  try { assert.ok((await C.browse("row:fanfavorites")).items.length); } finally { globalThis.kino = real; }
});
