import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

const RealDate = Date;
const FIXED = RealDate.parse("2026-12-15T12:00:00Z");
globalThis.Date = class extends RealDate {
  constructor(...a) { a.length ? super(...a) : super(FIXED); }
  static now() { return FIXED; }
};

await setupKino({ fixture: "screen-explore" });
const { screen, screenEvent } = await import("../src/screen/index.js");
const { vmKey, tabKey } = await import("../src/screen/state.js");
const X = await import("../src/screen/explore.js");
const R = X.routes;

const ctxs = [["phone", []], ["phone", ["immersive"]], ["tv", ["immersive", "focusDetails"]]].map(([device, caps]) => ({ device, size: { widthClass: "compact" }, lang: "es", caps, state: {}, route: { name: "main", params: {} } }));
const walk = (n, f) => { if (n && typeof n === "object") { f(n); for (const v of Object.values(n)) (Array.isArray(v) ? v : [v]).forEach((x) => walk(x, f)); } };
const keysOk = (t) => { const k = []; walk(t, (n) => { if (typeof n.key === "string" && typeof n.type === "string") k.push(n.key); }); assert.equal(new Set(k).size, k.length, "duplicate keys"); };
const nodes = (n) => (n && typeof n === "object" ? 1 + Object.values(n).reduce((a, v) => a + (Array.isArray(v) ? v.reduce((b, x) => b + nodes(x), 0) : nodes(v)), 0) : 0);
const ok = (tree) => { const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); return tree; };
const size = (vm) => { const n = JSON.stringify(vm).length; assert.ok(n <= 12 * 1024, `vm ${n}`); return n; };
const checkAll = (vm, view) => ctxs.map((c) => { const t = ok(view(vm, c)); assert.ok(nodes(t) <= 600, "nodes " + nodes(t)); keysOk(t); return t; });
const tabVm = (sel) => X.tabs[0].load().then((vm) => (sel === "interests" ? vm : X.events.explorePick({ value: sel, state: {} }).then((a) => a.state.vm[tabKey("explore")])));
const navs = (tree) => { const o = []; walk(tree, (n) => { for (const k of ["onTap", "onPressed"]) if (n[k]?.event === "nav") o.push(JSON.parse(n[k].arg)); }); return o; };

test("Explorar is the third tab; Noticias, Cines and Buscar follow", async () => {
  const t = await screen({ ...ctxs[0], state: { tab: "explore" } });
  const items = (await screen({ ...ctxs[0], caps: [], state: { tab: "explore" } })).bottomNavigationBar.items.map((i) => i.key);
  assert.deepEqual(items, ["home", "rankings", "explore", "news", "cinemas"]);
  assert.ok(t);
});

test("Subgéneros: several categories with interest chips, each opens interest", async () => {
  const vm = await tabVm("interests");
  assert.ok(vm.cats.length >= 10);
  console.log("interests vm", size(vm));
  for (const t of checkAll(vm, X.tabs[0].view)) {
    assert.ok(navs(t).filter((n) => n.route === "interest").length >= 50);
    assert.match(JSON.stringify(t), /Chips/);
  }
});

test("Premios: the event list, no live banner while IMDb answers null", async () => {
  const vm = await tabVm("awards");
  assert.equal(vm.live, null);
  console.log("awards vm", size(vm));
  for (const t of checkAll(vm, X.tabs[0].view)) {
    assert.equal(navs(t).filter((n) => n.route === "awardEvent").length, X.EVENTS.length);
    assert.ok(!JSON.stringify(t).includes('"key":"live"'));
  }
});

test("Premios: a live gala answer shows the banner", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: async (url, init) => {
    if (String(init?.body?.json?.query).includes("eventLiveResults")) {
      const data = { eventLiveResults: { displayTitle: { value: "Gala en vivo" }, displayDescription: { value: "Ahora" }, eventEditionAward: { awardName: "X", winners: [{ category: { text: "Mejor película" }, awardedEntities: { awardTitles: [{ title: { ignoreUseGetUserPreferredTitleTxt: { text: "Oppenheimer" } } }] } }] } } };
      return { ok: true, status: 200, json: () => ({ data }) };
    }
    return real.fetch(url, init);
  } };
  try {
    const vm = await tabVm("awards");
    assert.equal(vm.live.t, "Gala en vivo");
    for (const t of checkAll(vm, X.tabs[0].view)) assert.match(JSON.stringify(t), /Mejor película: Oppenheimer/);
  } finally { globalThis.kino = real; }
});

test("Videos: three rows, every video opens the trailer route", async () => {
  const vm = await tabVm("videos");
  assert.equal(vm.rows.length, 3);
  console.log("videos vm", size(vm));
  for (const t of checkAll(vm, X.tabs[0].view)) {
    const n = navs(t);
    assert.equal(n.filter((x) => x.route === "videoList").length, 3);
    assert.ok(n.filter((x) => x.route === "trailer" && /^vi\d+$/.test(x.params.videoId)).length >= 15);
  }
});

test("interest in0000015: name, description and a paged grid", async () => {
  const vm = await R.interest.load({ id: "in0000015" });
  assert.ok(vm.name && vm.desc && vm.items.length >= 20 && vm.next);
  console.log("interest vm", size(vm));
  checkAll(vm, (v, c) => R.interest.view(v, { ...c, route: { name: "interest", params: { id: "in0000015" } } }));
  const more = await R.interest.more(vm, { id: "in0000015" });
  assert.ok(more.items.length > vm.items.length);
  assert.equal(new Set(more.items.map((i) => i.id)).size, more.items.length);
  await assert.rejects(R.interest.load({ id: "nope" }));
});

test("Óscar: winners of best picture contain Oppenheimer; nominees give more", async () => {
  const vm = await R.awardEvent.load({ eventId: "ev0000003" });
  assert.ok(vm.winners && vm.cat === "bestPicture");
  assert.ok(vm.items.some((i) => i.id === "tt15398776"));
  console.log("award vm", size(vm));
  checkAll(vm, (v, c) => R.awardEvent.view(v, { ...c, route: { name: "awardEvent", params: { eventId: "ev0000003" } } }));
  const route = { name: "awardEvent", params: { eventId: "ev0000003" } };
  const key = vmKey(route.name, route.params);
  const a = await screenEvent({ ...ctxs[0], name: "awardPick", value: "nominees", route, state: { vm: { [key]: vm }, order: [key] } });
  const nom = a.state.vm[key];
  assert.equal(nom.winners, false);
  assert.ok(nom.total > vm.total, `${nom.total} > ${vm.total}`);
  const b = await screenEvent({ ...ctxs[0], name: "awardCat", value: "all", route, state: { vm: { [key]: nom }, order: [key] } });
  assert.equal(b.state.vm[key].cat, "");
  assert.ok(b.state.vm[key].total > nom.total);
  assert.equal(await screenEvent({ ...ctxs[0], name: "awardPick", value: "bogus", route, state: { vm: { [key]: vm } } }), null);
});

for (const ev of X.EVENTS) {
  test(`award event ${ev.id} (${ev.label[1]}) returns titles`, async () => {
    const vm = await R.awardEvent.load({ eventId: ev.id });
    assert.ok(vm.items.length >= 1, ev.id);
    size(vm);
    checkAll(vm, (v, c) => R.awardEvent.view(v, { ...c, route: { name: "awardEvent", params: { eventId: ev.id } } }));
  });
}
test("unknown award event is not_found", async () => {
  await assert.rejects(R.awardEvent.load({ eventId: "ev9999999" }));
});

test("videoList trending: every video opens trailer {videoId}", async () => {
  const vm = await R.videoList.load({ kind: "trending" });
  assert.ok(vm.items.length >= 10);
  size(vm);
  for (const t of checkAll(vm, (v, c) => R.videoList.view(v, { ...c, route: { name: "videoList", params: { kind: "trending" } } }))) {
    const n = navs(t);
    assert.equal(n.length, vm.items.length);
    assert.ok(n.every((x) => x.route === "trailer" && x.params.videoId.startsWith("vi")));
  }
});

test("videoList clips pages with more", async () => {
  const vm = await R.videoList.load({ kind: "clips" });
  assert.ok(vm.next);
  const m = await R.videoList.more(vm);
  assert.ok(m.items.length > vm.items.length);
  assert.ok(JSON.stringify(m).length <= 12 * 1024 * 2);
});
