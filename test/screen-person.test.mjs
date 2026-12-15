import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";
import { checkScreenTree } from "../sdk/screen.mjs";

// Upcoming credits depend on today's date: keep the clock where the tape was recorded.
const RealDate = Date;
const FIXED = RealDate.parse("2026-12-15T12:00:00Z");
globalThis.Date = class extends RealDate {
  constructor(...a) { a.length ? super(...a) : super(FIXED); }
  static now() { return FIXED; }
};

await setupKino({ fixture: "screen-person" });
const { routes, events, creditItems } = await import("../src/screen/person.js");
const { vmKey } = await import("../src/screen/state.js");

const ID = "nm0000206";
const devices = [
  { device: "phone", size: { widthClass: "compact" }, lang: "es", caps: [] },
  { device: "phone", size: { widthClass: "compact" }, lang: "es", caps: ["immersive"] },
  { device: "tv", size: { widthClass: "expanded" }, lang: "es", caps: ["immersive", "focusDetails"] },
];
const ok = (node) => {
  const r = checkScreenTree(node, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree);
  return JSON.stringify(r.tree);
};
const walk = (n, f) => { if (n && typeof n === "object") { f(n); Object.values(n).forEach((v) => walk(v, f)); } };
const nodes = (t) => { let c = 0; walk(t, (n) => { if (typeof n.type === "string") c++; }); return c; };
const keys = (t) => { const o = []; walk(t, (n) => { if (typeof n.key === "string" && typeof n.type === "string") o.push(n.key); }); return o; };
const check = (name, vm) => {
  assert.ok(JSON.stringify(vm).length <= 12 * 1024, `${name} vm ${JSON.stringify(vm).length}`);
  for (const ctx of devices) {
    const tree = routes[name].view(vm, ctx);
    ok(tree);
    assert.ok(nodes(tree) <= 600, `${name} nodes ${nodes(tree)}`);
    const k = keys(tree);
    assert.equal(new Set(k).size, k.length, `${name} duplicate keys`);
  }
};

test("person: born 1964 Beirut, known for with onTap to title", async () => {
  const vm = await routes.person.load({ id: ID });
  check("person", vm);
  for (const ctx of devices) {
    const tree = routes.person.view(vm, ctx);
    const s = ok(tree);
    assert.match(s, /1964/);
    assert.match(s, /Beirut/);
    assert.match(s, /16 premios/);
    const cards = [];
    walk(tree, (n) => n.type === "titleCard" && cards.push(n));
    assert.ok(cards.length >= 4);
    assert.ok(cards.every((c) => JSON.parse(c.onTap.arg).route === "title"));
    assert.ok(s.includes('\\"kind\\":\\"name'), "gallery/videos buttons carry kind:name");
  }
});

test("personBio: facts table, paragraphs, trademarks and quotes", async () => {
  const vm = await routes.personBio.load({ id: ID });
  check("personBio", vm);
  assert.ok(vm.marks.length >= 3 && vm.quotes.length >= 1);
  const s = JSON.stringify(routes.personBio.view(vm, devices[0]));
  assert.match(s, /1964/);
  assert.match(s, /DataTable/);
  assert.match(s, /Rasgos distintivos/);
  assert.match(s, /Frases/);
  assert.match(s, /Keanu Charles Reeves/);
});

test("personBio with spouses (Tom Hanks)", async () => {
  const vm = await routes.personBio.load({ id: "nm0000158" });
  check("personBio", vm);
  assert.ok(vm.spouses.length >= 2);
  assert.match(JSON.stringify(routes.personBio.view(vm, devices[0])), /Rita Wilson/);
  assert.ok(vm.spouses.every((x) => !/undefined/.test(x)));
});

test("personFilmography: role chips switch the credits, upcoming marked", async () => {
  const vm = await routes.personFilmography.load({ id: ID });
  check("personFilmography", vm);
  assert.ok(vm.groups.length >= 3);
  assert.equal(vm.sel, vm.groups[0].id);
  assert.ok(vm.items.length >= 30);
  assert.ok(vm.items.some((i) => i.c), "character names");
  assert.ok(vm.items.some((i) => i.up), "upcoming credits");
  const yrs = vm.items.map((i) => i.year || 0);
  // Sorted by release date; IMDb's releaseYear can differ by one from the date's year (festival vs wide release).
  let lo = Infinity;
  yrs.forEach((y) => { assert.ok(y <= lo + 1, "newest first"); lo = Math.min(lo, y || Infinity) === Infinity ? lo : Math.min(lo, y); });
  const last = yrs.lastIndexOf(0); if (last >= 0) assert.ok(yrs.slice(last).every((y) => y === 0), "undated last");
  assert.ok(vm.items.every((i) => !("w" in i)));
  assert.match(JSON.stringify(routes.personFilmography.view(vm, devices[0])), / de \d+/);
  for (const ctx of devices) {
    const tree = routes.personFilmography.view(vm, ctx);
    const chips = []; const cards = [];
    walk(tree, (n) => { if (n.type === "Chips") chips.push(n); if (n.type === "titleCard") cards.push(n); });
    assert.equal(chips.length, 1);
    assert.equal(chips[0].options.length, vm.groups.length);
    assert.ok(cards.length >= 30 && cards.every((c) => JSON.parse(c.onTap.arg).route === "title"));
    assert.match(JSON.stringify(tree), /Próximo/);
  }
  const other = vm.groups[1].id;
  const ev = { name: "personRole", arg: other, route: { name: "personFilmography", params: { id: ID } }, state: { vm: { [vmKey("personFilmography", { id: ID })]: vm } } };
  const ans = await events.personRole(ev);
  const next = ans.state.vm[vmKey("personFilmography", { id: ID })];
  assert.equal(next.sel, other);
  assert.notDeepEqual(next.items.map((i) => i.id), vm.items.map((i) => i.id));
  check("personFilmography", next);
});

test("personAwards: grouped by event with Ganó / Nominada", async () => {
  const vm = await routes.personAwards.load({ id: ID });
  check("personAwards", vm);
  const s = JSON.stringify(routes.personAwards.view(vm, devices[0]));
  assert.match(s, /Nominada/);
  if (vm.items.some((i) => i.win)) assert.match(s, /Ganó/);
  const tapped = []; walk(routes.personAwards.view(vm, devices[0]), (n) => n.type === "Card" && n.onTap && tapped.push(n));
  assert.ok(tapped.every((c) => JSON.parse(c.onTap.arg).route === "title"));
  assert.ok(vm.total >= vm.items.length);
  if (vm.total > vm.items.length) assert.match(JSON.stringify(routes.personAwards.view(vm, devices[0])), /de \d+/);
});

test("personTrivia: one card per fact", async () => {
  const vm = await routes.personTrivia.load({ id: ID });
  check("personTrivia", vm);
  let cards = 0; walk(routes.personTrivia.view(vm, devices[0]), (n) => n.type === "Card" && cards++);
  assert.equal(cards, vm.items.length);
  assert.ok(cards >= 3);
});

test("personNews: cards with image, title, source and tap to the article", async () => {
  const vm = await routes.personNews.load({ id: ID });
  check("personNews", vm);
  const tree = routes.personNews.view(vm, devices[0]);
  const cards = []; walk(tree, (n) => n.type === "Card" && cards.push(n));
  assert.ok(cards.length >= 3);
  assert.ok(cards.every((c) => JSON.parse(c.onTap.arg).route === "article"));
  assert.match(JSON.stringify(tree), /"type":"Image"/);
});

test("creditItems: year-only credits are upcoming only after the current year; order by real date", () => {
  const t = (id, releaseDate, y) => ({ title: { id, ignoreUseGetUserPreferredTitleTxt: { text: id }, releaseYear: { startYear: y }, releaseDate, titleType: { id: "movie" } } });
  const nodes = [
    t("tt1", null, 2026), t("tt2", null, 2027), t("tt3", { year: 2026, month: 12, day: 14 }, 2026), t("tt4", { year: 2026, month: 12, day: 16 }, 2026),
    t("tt5", { year: 2025, month: 1, day: 1 }, 2025), t("tt6", null, 0), t("tt7", { year: 2026, month: 12 }, 2026),
  ];
  const items = creditItems(nodes, 20261215);
  const by = Object.fromEntries(items.map((i) => [i.id, !!i.up]));
  assert.deepEqual(by, { tt1: false, tt2: true, tt3: false, tt4: true, tt5: false, tt6: false, tt7: false });
  assert.deepEqual(items.map((i) => i.id), ["tt2", "tt1", "tt7", "tt4", "tt3", "tt5", "tt6"]);
  assert.ok(items.every((i) => !("w" in i)));
});
