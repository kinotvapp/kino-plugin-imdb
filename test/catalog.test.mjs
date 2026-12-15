import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "catalog" });
const C = await import("../src/catalog.js");

const rejectsCode = (p, code) => assert.rejects(p, (e) => (e.code ?? e.kind ?? e.message).toString().includes(code) || /not_found/.test(String(e.message)));

test("home: 4 filas en orden, ítems con open a la pantalla de título", async () => {
  const rows = await C.home();
  assert.deepEqual(rows.map((r) => r.id), ["popular", "boxoffice", "trailers", "comingsoon"]);
  for (const r of rows) {
    assert.equal(r.ref, `row:${r.id}`);
    assert.ok(r.items.length >= 1, r.id);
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
  assert.ok(p.items[0].rating >= 8.5);
  assert.ok(p.next);
});

test("browse top250tv", async () => {
  const p = await C.browse("row:top250tv");
  assert.ok(p.items.length >= 50);
  assert.equal(p.items[0].kind, "series");
});

test("browse genre:Horror pagina con cursor", async () => {
  const a = await C.browse("row:genre:Horror");
  assert.ok(a.next && a.items.length);
  const b = await C.browse("row:genre:Horror", a.next);
  assert.ok(b.items.length);
  const ids = new Set(a.items.map((i) => i.id));
  assert.ok(b.items.every((i) => !ids.has(i.id)));
});

test("browse de filas con ids hidratados: fanfavorites", async () => {
  const p = await C.browse("row:fanfavorites");
  assert.ok(p.items.length >= 1 && p.items.every((i) => i.title));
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
  assert.ok(w.items.every((i) => i.ref.startsWith("title:") && i.title));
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
