import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

const recorded = await setupKino({ fixture: "meta" });
const { meta, metaMany } = await import("../src/meta.js");

const M = "https://m.media-amazon.com/images/M/";
const pic = (name, width, height, ...languages) => ({ url: `${M}${name}@._V1_.jpg`, width, height, languages: languages.map((id) => ({ id })) });
const list = (...nodes) => ({ edges: nodes.map((node) => ({ node })) });
const title = (id, over = {}) => ({
  id, titleText: { text: "Mi pobre angelito" }, releaseYear: { year: 1990 }, primaryImage: pic("main", 987, 1433, "es"),
  plot: { language: { id: "es-MX" }, plotText: { plainText: "Un niño solo en casa." } }, titleGenres: { genres: [{ genre: { text: "Comedia" } }] },
  runtime: { seconds: 6180 }, ratingsSummary: { aggregateRating: 7.8 }, metacritic: { metascore: { score: 63 } },
  posters: list(), stills: list(pic("still", 1920, 1080)),
  principalCreditsV2: [{ credits: [{ name: { nameText: { text: "Macaulay Culkin" }, primaryImage: pic("face", 400, 600) }, creditedRoles: list({ characters: list({ name: "Kevin" }) }) }] }],
  ...over,
});
const ask = (imdb, lang = "es") => ({ type: "movie", ids: { imdb }, lang });
const many = (ids, lang = "es") => metaMany({ titles: ids.map((imdb) => ({ type: "movie", ids: { imdb } })), lang });

// A made-up IMDb with an empty cache, until the test ends: [known] is what it has under each id (it answers the id alone for any other,
// and leaves out one that is null). Returns the requests made.
async function fakeImdb(t, known = {}, { config = {}, down = false } = {}) {
  const real = await setupKino({ fixture: "meta", config });
  const asked = [];
  t.after(() => { globalThis.kino = recorded; });
  globalThis.kino = { ...real, fetch: async (_, { headers, body }) => {
    const { id, ids } = body.json.variables;
    asked.push({ lang: headers["x-imdb-user-language"], country: headers["x-imdb-user-country"], ids: ids || [id] });
    if (down) throw new Error("offline");
    const has = (tt) => (known[tt] === undefined ? { id: tt, titleText: null } : known[tt]);
    return { ok: true, status: 200, json: () => ({ data: ids ? { titles: ids.map(has).filter(Boolean) } : { title: has(id) } }) };
  } };
  return asked;
}

test("meta de Matrix, grabada: todo lo que IMDb tiene, con un fondo horizontal que no es el póster", async () => {
  const m = await meta(ask("tt0133093"));
  assert.equal(m.title, "Matrix");
  assert.deepEqual(m.ratings[0], { source: "imdb", value: 8.7 });
  assert.equal(m.cast[0].name, "Keanu Reeves");
  assert.ok(m.cast.length <= 20 && m.cast[0].photo);
  assert.equal(m.runtimeMinutes, 136);
  assert.equal(m.year, "1999");
  assert.ok(m.overview && m.genres.length);
  assert.match(m.poster, /\._V1_QL75_UX600_\.jpg$/);
  assert.match(m.backdrop, /\._V1_QL75_UX1280_\.jpg$/);
  assert.notEqual(m.backdrop.split("._V1_")[0], m.poster.split("._V1_")[0]);
});

test("metaMany grabada: cada título en su lugar, sin reparto y con {width} donde va el ancho", async () => {
  const [matrix, none, home] = await metaMany({ titles: [{ type: "movie", ids: { imdb: "tt0133093" } }, { type: "movie", ids: { tmdb: 603 } }, { type: "movie", ids: { imdb: "tt0099785", tmdb: 771 } }], lang: "es" });
  assert.equal(none, null);
  assert.deepEqual([matrix.title, home.title], ["Matrix", "Mi pobre angelito"]);
  for (const m of [matrix, home]) {
    assert.equal(m.cast, undefined);
    assert.ok(m.overview && m.year && m.ratings.length);
    for (const url of [m.poster, m.backdrop]) assert.match(url, /^https:\/\/m\.media-amazon\.com\/images\/M\/[^{}]+\._V1_QL75_UX\{width\}_\.jpg$/);
  }
});

test("sin id de IMDb, o uno que IMDb no conoce, es null", async (t) => {
  const asked = await fakeImdb(t);
  for (const ids of [{ tmdb: 603 }, { imdb: "603" }, {}, undefined]) assert.equal(await meta({ type: "movie", ids }), null);
  assert.equal(await meta(undefined), null);
  assert.deepEqual(asked, []);
  assert.equal(await meta(ask("tt9")), null);
  assert.deepEqual(await many(["tt9"]), [null]);
});

test("español de Latinoamérica, salvo el país o el idioma que la persona escogió en KIMDb", async (t) => {
  const cases = [
    ["es", {}, "es-MX", "MX"], ["en", {}, "en-US", "US"], [undefined, {}, "es-MX", "MX"],
    ["es", { country: "US" }, "es-MX", "MX"], // the factory value
    ["es", { country: "ES" }, "es-ES", "ES"], ["es", { country: "CA" }, "es-MX", "CA"], ["en", { country: "GB" }, "en-US", "GB"],
    ["es", { language: "en" }, "en-US", "US"], ["en", { language: "es" }, "es-MX", "MX"],
  ];
  for (const [lang, config, language, country] of cases) {
    const asked = await fakeImdb(t, {}, { config });
    await meta({ ...ask("tt1"), lang });
    await metaMany({ titles: [{ type: "movie", ids: { imdb: "tt1" } }], lang });
    assert.deepEqual(asked.map((a) => [a.lang, a.country]), [[language, country], [language, country]], JSON.stringify([lang, config]));
  }
});

test("lo guardado en un idioma no contesta en otro", async (t) => {
  const asked = await fakeImdb(t, { tt1: title("tt1") });
  for (const lang of ["es", "en", "es", "en"]) { await meta(ask("tt1", lang)); await many(["tt1"], lang); }
  assert.deepEqual(asked.map((a) => a.lang), ["es-MX", "es-MX", "en-US", "en-US"]);
});

test("la sinopsis solo va si está en el idioma pedido; lo demás del título, igual", async (t) => {
  const plot = (id) => ({ plot: { language: id && { id }, plotText: { plainText: "Texto" } } });
  await fakeImdb(t, { tt1: title("tt1", plot("en-US")), tt2: title("tt2", plot("es-ES")), tt3: title("tt3", plot("es-MX")), tt4: title("tt4", plot(null)) });
  for (const [lang, sent] of [["es", [undefined, "Texto", "Texto", undefined]], ["en", ["Texto", undefined, undefined, undefined]]]) {
    const row = await many(["tt1", "tt2", "tt3", "tt4"], lang);
    assert.deepEqual(row.map((m) => m.overview), sent, lang);
    for (const [i, m] of row.entries()) {
      const page = await meta(ask("tt" + (i + 1), lang));
      assert.equal(page.overview, sent[i], lang);
      for (const one of [m, page]) assert.ok(one.title && one.poster && one.backdrop && one.genres.length && one.ratings.length && (one.overview || !("overview" in one)));
    }
  }
});

test("un póster de menos de 500 px se cambia por otro en ese idioma, o no va", async (t) => {
  const small = pic("small", 309, 445, "es");
  const posters = list(pic("english", 1000, 1500, "en"), pic("tiny", 499, 740, "es"), pic("latin", 500, 740, "en", "es"), pic("later", 900, 1300, "es"));
  await fakeImdb(t, {
    tt1: title("tt1", { primaryImage: small, posters }), tt2: title("tt2", { primaryImage: small, posters: list(small, pic("english", 1000, 1500, "en")) }),
    tt3: title("tt3", { primaryImage: pic("just", 500, 740, "en"), posters }), tt4: title("tt4", { primaryImage: null, posters: null }),
  });
  const names = async (lang) => (await many(["tt1", "tt2", "tt3", "tt4"], lang)).map((m) => m.poster && m.poster.slice(M.length).split("@")[0]);
  assert.deepEqual(await names("es"), ["latin", undefined, "just", undefined]);
  assert.deepEqual(await names("en"), ["english", "english", "just", undefined]);
  assert.equal((await meta(ask("tt1"))).poster, `${M}latin@._V1_QL75_UX600_.jpg`);
  assert.equal("poster" in (await meta(ask("tt2"))), false);
});

test("el fondo es una escena ancha y horizontal, mejor cerca de 16:9, y si no hay no va", async (t) => {
  const stills = (...s) => ({ stills: list(...s) });
  await fakeImdb(t, {
    tt1: title("tt1", stills(pic("tall", 2000, 3000), pic("narrow", 1279, 720), pic("scope", 3000, 1256), pic("sixteen", 1600, 900))),
    tt2: title("tt2", stills(pic("square", 2000, 1400), pic("strip", 3000, 1200), pic("three", 2048, 1365), pic("scope", 3000, 1256))),
    tt3: title("tt3", stills(pic("square", 2000, 1400), pic("strip", 3000, 1200))), tt4: title("tt4", stills()),
  });
  const out = await many(["tt1", "tt2", "tt3", "tt4"]);
  assert.deepEqual(out.map((m) => m.backdrop && m.backdrop.slice(M.length).split("@")[0]), ["sixteen", "three", undefined, undefined]);
  assert.equal((await meta(ask("tt1"))).backdrop, `${M}sixteen@._V1_QL75_UX1280_.jpg`);
});

test("metaMany pide de una sola vez los que no tiene, y contesta en el orden pedido", async (t) => {
  const known = Object.fromEntries(["tt1", "tt2", "tt3"].map((id, i) => [id, title(id, { titleText: { text: "Título " + (i + 1) } })]));
  const asked = await fakeImdb(t, known);
  assert.deepEqual((await many(["tt2"])).map((m) => m.title), ["Título 2"]);
  const out = await metaMany({ titles: [...["tt3", "tt2", "tt9", "tt3", "tt1"].map((imdb) => ({ type: "movie", ids: { imdb } })), { type: "movie", ids: { tmdb: 7 } }, null], lang: "es" });
  assert.deepEqual(out.map((m) => m && m.title), ["Título 3", "Título 2", null, "Título 3", "Título 1", null, null]);
  assert.deepEqual(asked.map((a) => a.ids), [["tt2"], ["tt3", "tt9", "tt1"]]);
  assert.equal(out[0].cast, undefined);
  await many(["tt1", "tt2", "tt3", "tt9"]);
  assert.equal(asked.length, 2); // the one IMDb does not know is kept too
  assert.deepEqual(await metaMany({ titles: [], lang: "es" }), []);
  assert.deepEqual(await metaMany(), []);
});

test("metaMany atiende 25 títulos como máximo; el resto queda en null, en su lugar", async (t) => {
  const ids = Array.from({ length: 27 }, (_, i) => "tt" + (i + 1));
  const asked = await fakeImdb(t, Object.fromEntries(ids.map((id) => [id, title(id)])));
  const out = await many(ids);
  assert.equal(out.length, 27);
  assert.deepEqual(out.map((m) => m !== null), ids.map((_, i) => i < 25));
  assert.deepEqual(asked.map((a) => a.ids.length), [25]);
});

test("un fallo de IMDb es un fallo, no «no lo tiene», y no se guarda", async (t) => {
  await fakeImdb(t, {}, { down: true });
  await assert.rejects(meta(ask("tt1")), { code: "unavailable" });
  await assert.rejects(many(["tt1"]), { code: "unavailable" });
  const asked = await fakeImdb(t, { tt1: null, tt2: title("tt2") });
  for (let i = 0; i < 2; i++) assert.deepEqual((await many(["tt1", "tt2"])).map((m) => !!m), [false, true]);
  assert.deepEqual(asked.map((a) => a.ids), [["tt1", "tt2"], ["tt1"]]);
});
