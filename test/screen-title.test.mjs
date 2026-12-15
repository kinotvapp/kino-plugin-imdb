import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

// Date-dependent queries (seasons, coming soon) must hit the same tape entries every day.
const RealDate = Date;
const FIXED = RealDate.parse("2026-12-15T12:00:00Z");
globalThis.Date = class extends RealDate {
  constructor(...a) { a.length ? super(...a) : super(FIXED); }
  static now() { return FIXED; }
};

await setupKino({ fixture: "screen-title" });
const { screen, screenEvent } = await import("../src/screen/index.js");
const { vmKey } = await import("../src/screen/state.js");
const T = (await import("../src/screen/title.js")).routes;
const C = await import("../src/catalog.js");

const ctxs = [["phone", []], ["phone", ["immersive"]], ["tv", ["immersive", "focusDetails"]]].map(([device, caps]) => ({ device, size: { widthClass: "compact" }, lang: "es", caps, state: {}, route: { name: "main", params: {} } }));
const keysOk = (t) => { const k = []; walk(t, (n) => { if (typeof n.key === "string" && typeof n.type === "string") k.push(n.key); }); assert.equal(new Set(k).size, k.length, "duplicate keys"); };
const nodes = (n) => (n && typeof n === "object" ? 1 + Object.values(n).reduce((a, v) => a + (Array.isArray(v) ? v.reduce((b, x) => b + nodes(x), 0) : nodes(v)), 0) : 0);
const walk = (n, f) => { if (n && typeof n === "object") { f(n); for (const v of Object.values(n)) (Array.isArray(v) ? v : [v]).forEach((x) => walk(x, f)); } };
const texts = (tree) => { const o = []; walk(tree, (n) => { for (const k of ["text", "title", "subtitle"]) if (typeof n[k] === "string") o.push(n[k]); }); return o.join("\n"); };
const ok = (tree) => { const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); return tree; };
const show = (name, params, vm, ctx) => ok(T[name].view(vm, ctx));
const all = async (name, params) => {
  const vm = await T[name].load(params, {});
  assert.ok(JSON.stringify(vm).length <= 12 * 1024, `${name} vm ${JSON.stringify(vm).length}`);
  const trees = ctxs.map((c) => show(name, params, vm, c));
  trees.forEach((t) => { assert.ok(nodes(t) <= 600, `${name} nodes ${nodes(t)}`); keysOk(t); });
  return { vm, trees };
};
const routesTo = (tree) => { const o = []; walk(tree, (n) => { for (const k of ["onTap", "onPressed"]) { const a = n[k]; if (a?.event === "nav") o.push(JSON.parse(a.arg).route); } }); return o; };

test("title Matrix: header, cast, trailer and watch buttons", async () => {
  const { vm, trees } = await all("title", { id: "tt0133093" });
  for (const t of trees) {
    const s = texts(t) + JSON.stringify(t);
    assert.match(s, /8\.7/);
    assert.match(s, /Keanu Reeves/);
    assert.ok(JSON.stringify(t).includes("titlePlay"), "play control");
    let watch = false; walk(t, (n) => { if (n.onPressed?.go?.titleByIds?.imdb === "tt0133093") watch = true; });
    assert.ok(watch, "watch button");
  }
  assert.ok(vm.cast.length >= 5 && vm.cast.length <= 15);
  assert.ok(vm.directors.length);
  assert.ok(vm.similar.length);
});

test("title without videos: no trailer button", async () => {
  const rows = await C.browse("row:comingsoon");
  let found = false;
  for (const it of rows.items) {
    const vm = await T.title.load({ id: it.id }, {});
    if (vm.trailer) continue;
    found = true;
    for (const c of ctxs) assert.ok(!JSON.stringify(show("title", {}, vm, c)).includes("titlePlay"));
    break;
  }
  assert.ok(found, "need a coming-soon title without videos");
});

test("title series: episodes entry; episodes season 1 lists 10 rated episodes", async () => {
  const { trees } = await all("title", { id: "tt0944947" });
  for (const t of trees) assert.ok(routesTo(t).includes("titleEpisodes"));
  const { vm, trees: et } = await all("titleEpisodes", { id: "tt0944947", season: "1" });
  assert.equal(vm.eps.length, 10);
  assert.ok(vm.eps.every((e) => e.rating > 0 && e.still));
  const s = JSON.stringify(et[0]);
  assert.match(s, /"type":"Image"/);
  assert.match(s, /★ 8/);
  assert.match(s, /Winter Is Coming/);
  assert.ok(vm.seasons.length >= 8);
  assert.match(JSON.stringify(et[0]), /Chips/);
});

test("season chip event reloads into the same route vm", async () => {
  const route = { name: "titleEpisodes", params: { id: "tt0944947", season: "1" } };
  const key = vmKey(route.name, route.params);
  const r = await screenEvent({ name: "titleSeason", arg: "2", state: { vm: { [key]: { id: "x" } } }, route, device: "phone", lang: "es" });
  assert.equal(r.state.vm[key].season, "2");
  assert.equal(r.state.vm[key].eps.length, 10);
});

test("sub-routes of Matrix have data and validate", async () => {
  for (const name of ["titleTrivia", "titleAwards", "titleReviews", "titleParents", "titleSpecs", "titleNews", "titleLists", "titleQuotes", "titleGoofs", "titleSoundtracks"]) {
    const { vm, trees } = await all(name, { id: "tt0133093" });
    assert.ok(vm.name === "Matrix", name);
    const body = vm.items ?? vm.users ?? vm.cats ?? vm.box;
    assert.ok(body.length > 0, `${name} empty`);
    assert.ok(texts(trees[0]).length > 20);
  }
});

test("titleReviews: histogram bars, aggregate, Metascore and review cards", async () => {
  const { vm, trees } = await all("titleReviews", { id: "tt0133093" });
  assert.equal(vm.bars.length, 10);
  assert.ok(vm.users.length >= 1);
  for (const t of trees) {
    let bars = 0; let cards = 0;
    walk(t, (n) => { if (n.type === "LinearProgressIndicator") bars++; if (n.type === "Card" && n.key?.startsWith("ur")) cards++; });
    assert.equal(bars, 10);
    assert.ok(cards >= 1);
    const s = JSON.stringify(t);
    assert.match(s, /8\.7/);
    assert.match(s, /Metascore 73/);
    assert.match(s, /★ \d+/);
  }
});

test("titleParents: >= 3 categories, severity badge and bar, details expandable", async () => {
  const { vm, trees } = await all("titleParents", { id: "tt0133093" });
  assert.ok(vm.cats.length >= 3 && vm.cats.every((c) => c.sev));
  for (const t of trees) {
    let badges = 0; let tiles = 0; let bars = 0;
    walk(t, (n) => { if (n.type === "Badge" && /Leve|Moderada|Alta|Ninguna/.test(n.text)) badges++; if (n.type === "ExpansionTile") tiles++; if (n.type === "LinearProgressIndicator") bars++; });
    assert.ok(badges >= 3 && bars >= 3 && tiles >= 1);
  }
});

test("titleSpecs: box office and technical tables are not empty", async () => {
  const { vm, trees } = await all("titleSpecs", { id: "tt0133093" });
  assert.ok(vm.box.length && vm.tech.length);
  for (const t of trees) { let tables = 0; walk(t, (n) => n.type === "DataTable" && tables++); assert.equal(tables, 2); }
  assert.match(JSON.stringify(trees[0]), /Presupuesto/);
});

test("titleQuotes, titleGoofs, titleSoundtracks are cards and the title page links to them", async () => {
  for (const [name, key] of [["titleQuotes", "tq"], ["titleGoofs", "tg"], ["titleSoundtracks", "ts"]]) {
    const { vm, trees } = await all(name, { id: "tt0133093" });
    let cards = 0; walk(trees[0], (n) => n.type === "Card" && n.key?.startsWith(key) && cards++);
    assert.equal(cards, vm.items.length);
    assert.ok(cards >= 3);
  }
  const { trees } = await all("title", { id: "tt0133093" });
  for (const t of trees) for (const r of ["titleQuotes", "titleGoofs", "titleSoundtracks"]) assert.ok(routesTo(t).includes(r), r);
});

test("titleLists entries go to the list route; list pages and has a name and >=3 titles", async () => {
  const { vm, trees } = await all("titleLists", { id: "tt0133093" });
  assert.ok(routesTo(trees[0]).includes("list"));
  const l = await all("list", { id: vm.items[0].id });
  assert.ok(l.vm.name);
  assert.ok(l.vm.items.length >= 3);
  if (l.vm.next) {
    const more = await T.list.more(l.vm, { id: vm.items[0].id }, {});
    assert.ok(more.items.length > l.vm.items.length);
  }
});

test("news entries link to article", async () => {
  const { trees } = await all("titleNews", { id: "tt0133093" });
  assert.ok(routesTo(trees[0]).includes("article"));
});

test("textos con pareja es/en: premios y fechas de reseñas/noticias/episodios siguen el idioma", async () => {
  const { trees } = await all("titleAwards", { id: "tt0133093" });
  const s = JSON.stringify(trees[0]);
  assert.match(s, /Ganó/);
  assert.match(s, /Won/);
  assert.match(s, /Nominada/);
  const news = await T.titleNews.load({ id: "tt0133093" });
  const [es, en] = ["es", "en"].map((lang) => JSON.stringify(T.titleNews.view(news, { lang })));
  assert.match(es, /\d{1,2} (ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic) \d{4}/);
  assert.match(en, /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}/);
});
