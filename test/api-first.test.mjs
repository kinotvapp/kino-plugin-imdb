// API KIMDb goes first about other plugins' titles: with it on, KIMDb says nothing of them, and still answers for its own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

const real = await setupKino({ fixture: "door" });
const kimdb = await import("../src/plugin.js");
const api = await import("../src/api.js");
const theirs = (imdb) => ({ type: "movie", ids: { imdb } });

// A Kino of [apiVersion] that says [status] of API KIMDb. Returns what was asked: of IMDb, and which plugin Kino was asked about.
function kinoSaying(t, apiVersion, status) {
  const asked = { imdb: 0, repos: new Set() };
  t.after(() => { globalThis.kino = real; });
  globalThis.kino = {
    ...real, apiVersion,
    plugins: { setupStatus: async (repo) => { asked.repos.add(repo); if (typeof status !== "string") return status; throw Object.assign(new Error(status), { code: status }); } },
    fetch: async () => { asked.imdb++; return { ok: true, status: 200, json: () => ({ data: { title: null, titles: [] } }) }; },
  };
  return asked;
}

test("con API KIMDb encendida, KIMDb calla sobre los títulos de otros plugins", async (t) => {
  for (const [i, on] of ["no_setup", { ready: true, running: false }].entries()) {
    const asked = kinoSaying(t, 44, on);
    assert.equal(await kimdb.meta(theirs("tt200" + i)), null);
    assert.deepEqual(await kimdb.metaMany({ titles: [theirs("tt200" + i), theirs("tt201" + i)], lang: "es" }), [null, null]);
    assert.equal(await kimdb.trailer(theirs("tt200" + i)), null);
    assert.equal(asked.imdb, 0);
    assert.deepEqual([...asked.repos], ["kinotvapp/kino-plugin-imdb-api"]);
    await kimdb.trailer("title:tt202" + i);
    assert.equal(asked.imdb, 1, "su propio título");
  }
});

test("apagada, sin instalar o en un Kino anterior a 1.2.0, KIMDb contesta", async (t) => {
  let n = 0;
  for (const [apiVersion, status] of [[44, "not_installed"], [44, "rate_limited"], [43, "no_setup"]]) {
    const asked = kinoSaying(t, apiVersion, status);
    await kimdb.meta(theirs("tt30" + ++n));
    await kimdb.metaMany({ titles: [theirs("tt30" + n)], lang: "es" });
    await kimdb.trailer(theirs("tt30" + n));
    assert.equal(asked.imdb, 3, `${apiVersion} ${status}`);
  }
});

test("API KIMDb contesta siempre, también con KIMDb encendido", async (t) => {
  const asked = kinoSaying(t, 44, "no_setup");
  await api.meta(theirs("tt401"));
  await api.metaMany({ titles: [theirs("tt401")], lang: "es" });
  await api.trailer(theirs("tt401"));
  assert.equal(asked.imdb, 3);
  assert.equal(asked.repos.size, 0);
});
