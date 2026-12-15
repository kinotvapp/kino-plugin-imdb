import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

const kino = await setupKino({ fixture: "meta" });
const { meta } = await import("../src/meta.js");

test("meta de Matrix: nota, reparto y duración", async () => {
  let fetches = 0;
  const real = globalThis.kino;
  const timeouts = [];
  globalThis.kino = { ...real, fetch: (u, init) => { fetches++; timeouts.push(init.timeoutMs); return real.fetch(u, init); } };
  let m;
  try { m = await meta({ type: "movie", ids: { imdb: "tt0133093" }, lang: "es" }); } finally { globalThis.kino = real; }
  assert.equal(fetches, 1);
  assert.ok(timeouts[0] <= 5000, `meta timeoutMs ${timeouts[0]}`); // meta has 6 s in total
  assert.deepEqual(m.ratings[0], { source: "imdb", value: 8.7 });
  assert.ok(m.ratings.length <= 6);
  assert.equal(m.cast[0].name, "Keanu Reeves");
  assert.ok(m.cast.length > 0 && m.cast.length <= 20);
  assert.equal(m.runtimeMinutes, 136);
  assert.equal(m.year, "1999");
  assert.ok(m.title && m.overview && m.poster.startsWith("https://"));
});

test("sin id de IMDb devuelve null", async () => {
  assert.equal(await meta({ type: "movie", ids: { tmdb: 603 } }), null);
});
