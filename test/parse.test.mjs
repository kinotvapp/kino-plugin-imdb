import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "parse" });
const { op, EXAMPLES } = await import("../src/net.js");
const P = await import("../src/parse.js");

const title = async (id) => (await op("TitleReduxOverviewQuery", { id })).title;

test("titleItem de Matrix", async () => {
  const it = P.titleItem(await title("tt0133093"));
  assert.equal(it.id, "tt0133093");
  assert.equal(it.ref, "title:tt0133093");
  assert.equal(it.kind, "movie");
  assert.equal(it.year, 1999);
  assert.equal(it.rating, 8.7);
  assert.deepEqual(it.ids, { imdb: "tt0133093" });
  assert.match(it.poster, /^https:\/\//);
  assert.ok(it.runtimeMinutes > 100 && it.overview);
});

test("titleItem de una serie", async () => {
  assert.equal(P.titleItem(await title("tt0944947")).kind, "series");
});

test("sin rating: sin clave rating ni null", async () => {
  const node = await title("tt0133093");
  node.ratingsSummary = { aggregateRating: null, voteCount: 0 };
  const it = P.titleItem(node);
  assert.ok(!("rating" in it));
  assert.ok(Object.values(it).every((v) => v !== null && v !== undefined));
});

test("sin póster ni año: claves ausentes", () => {
  const it = P.titleItem({ id: "tt1", titleText: { text: "X" }, releaseYear: null, primaryImage: null });
  assert.ok(!("poster" in it) && !("year" in it));
  assert.ok(Object.values(it).every((v) => v !== null && v !== undefined));
});

test("sin título -> null; poster largo se descarta; géneros acotados", () => {
  assert.equal(P.titleItem({ id: "tt1" }), null);
  const long = "https://example.com/" + "a".repeat(2100);
  assert.ok(!("poster" in P.titleItem({ id: "tt1", titleText: { text: "X" }, primaryImage: { url: long } })));
  const genres = { genres: Array.from({ length: 8 }, (_, i) => ({ genre: { text: "g".repeat(40) + i } })) };
  const g = P.titleItem({ id: "tt1", titleText: { text: "X" }, titleGenres: genres }).genres;
  assert.equal(g.length, 5);
  assert.ok(g.every((x) => x.length <= 30));
});

test("formatos límite", () => {
  assert.equal(P.fmtVotes(999950), "1M");
  assert.equal(P.fmtVotes(undefined), "");
  assert.equal(P.fmtVotes(NaN), "");
  assert.equal(P.fmtMoney({}), "");
  assert.equal(P.fmtRuntime(3600), "1h");
  assert.equal(P.fmtRuntime(0), "");
  assert.equal(P.fmtRuntime(undefined), "");
});

test("titleItem del catálogo (TopMeter) y géneros (PopularTitles)", async () => {
  const top = P.edges((await op("TopMeterTitlesQuery", EXAMPLES.TopMeterTitlesQuery)).topMeterTitles);
  assert.ok(top.length > 0 && P.titleItem(top[0]).title);
  const pop = P.edges((await op("PopularTitlesQuery", EXAMPLES.PopularTitlesQuery)).movies);
  assert.ok(pop.some((n) => P.titleItem(n).genres?.length));
});

test("titleItem({}) es null", () => assert.equal(P.titleItem({}), null));

test("personItem", async () => {
  const names = (await op("NamesMetadataQuery", EXAMPLES.NamesMetadataQuery)).names;
  const p = P.personItem(names[0]);
  assert.equal(p.id, names[0].id);
  assert.ok(p.name);
  assert.ok(!JSON.stringify(p).includes("null"));
});

test("imageUrl", () => {
  assert.equal(P.imageUrl("https://m.media-amazon.com/images/M/MV5Babc._V1_.jpg", 300), "https://m.media-amazon.com/images/M/MV5Babc._V1_QL75_UX300_.jpg");
  assert.equal(P.imageUrl("https://m.media-amazon.com/images/M/MV5Babc._V1_UX100_CR0,0,100,100_.jpg", 300), "https://m.media-amazon.com/images/M/MV5Babc._V1_QL75_UX300_.jpg");
  assert.equal(P.imageUrl("https://example.com/a.jpg", 300), "https://example.com/a.jpg");
});

test("formatos", () => {
  assert.equal(P.fmtRuntime(8160), "2h 16m");
  assert.equal(P.fmtRuntime(2700), "45m");
  assert.equal(P.fmtVotes(2300174), "2.3M");
  assert.equal(P.fmtVotes(48200), "48.2K");
  assert.equal(P.fmtVotes(950), "950");
  assert.equal(P.fmtMoney({ amount: 14436128, currency: "USD" }), "$14.4M");
  assert.equal(P.fmtDate("2026-03-05", "es"), "5 mar 2026");
  assert.equal(P.fmtDate("2026-03-05", "en"), "Mar 5, 2026");
  assert.deepEqual(P.edges({ edges: [{ node: { a: 1 } }, null, { node: null }] }), [{ a: 1 }]);
  assert.deepEqual(P.edges(null), []);
});
