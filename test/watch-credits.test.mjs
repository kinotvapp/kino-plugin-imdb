import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "watch-credits" });
const { watchOptions } = await import("../src/watch.js");
const { fullCastPage } = await import("../src/credits.js");

test("watchOptions de Matrix en US", async () => {
  const w = await watchOptions("tt0133093", { country: "US" });
  assert.ok(w.length > 0);
  assert.ok(w.every((o) => o.provider && o.category));
});

test("watchOptions con country GB manda el encabezado y no usa la caché de US", async () => {
  const real = globalThis.kino;
  const seen = [];
  globalThis.kino = { ...real, fetch: (u, init) => { seen.push(init.headers["x-imdb-user-country"]); return real.fetch(u, init); } };
  try { await watchOptions("tt0133093", { country: "GB" }); } finally { globalThis.kino = real; }
  assert.deepEqual(seen, ["GB"]);
});

test("fullCastPage de Matrix pagina", async () => {
  const p1 = await fullCastPage("tt0133093");
  assert.equal(p1.people.length, 50);
  assert.equal(p1.people[0].name, "Keanu Reeves");
  assert.ok(p1.people.every((p) => p.id && p.job));
  assert.equal(typeof p1.next, "string");
  const p2 = await fullCastPage("tt0133093", p1.next);
  assert.ok(p2.people.length > 0);
  assert.notEqual(p2.people[0].id + p2.people[0].job, p1.people[0].id + p1.people[0].job);
});

test("fullCastPage de una serie trae episodios", async () => {
  const p = await fullCastPage("tt0903747");
  assert.ok(p.people.some((x) => x.episodes > 1));
});

test("fullCastPage desconocido no trae gente", async () => {
  assert.deepEqual((await fullCastPage("tt99999999"))?.people ?? [], []);
});
