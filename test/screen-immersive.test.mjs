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
await setupKino({ fixture: "screen-title" });
const ui = await import("../src/screen/ui.js");
const TM = await import("../src/screen/title.js");
const T = TM.routes;
const home = (await import("../src/screen/home.js")).tabs[0];

const insets = { top: 37, bottom: 24, left: 0, right: 0 };
const base = { size: { widthClass: "compact" }, lang: "es", state: {} };
const imm = { ...base, device: "phone", caps: ["immersive"], insets };
const plain = { ...base, device: "phone", caps: [] };
const tv = { ...base, device: "tv", caps: ["immersive", "focusDetails"], insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const ok = (t) => { const r = checkScreenTree(t, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); return t; };
const walk = (n, f, path = []) => { if (n && typeof n === "object") { f(n, path); for (const v of Object.values(n)) (Array.isArray(v) ? v : [v]).forEach((x) => walk(x, f, [...path, n])); } };
const find = (t, p) => { const o = []; walk(t, (n, path) => p(n) && o.push({ n, path })); return o; };

const vm = await T.title.load({ id: "tt0133093" }, {});
const titleTree = (ctx) => ok(ui.scaffold(ctx, { body: T.title.view(vm, ctx), back: true }));

test("title on phone with immersive cap: merged AppBar (Back start, Search end), unpadded 16:9 hero, info below", () => {
  const t = titleTree(imm);
  assert.equal(t.type, "Scaffold");
  assert.equal(t.immersive, undefined, "no immersive Scaffold on phone");
  assert.equal(t.appBar.mergeWithKinoBar, true);
  assert.equal(t.appBar.leading.onPressed, "back");
  assert.deepEqual(t.appBar.actions.map((a) => a.icon), ["search"]);
  const [img] = find(t, (n) => n.type === "Image" && n.fit === "cover");
  assert.ok(img, "hero image");
  assert.equal(img.n.aspect, "16:9");
  for (const a of img.path) assert.ok(!a.padding, "no padding above the hero image: " + a.type);
  const [play] = find(t, (n) => n.key === "hero-play");
  assert.ok(play, "play control over the picture");
  assert.equal(play.n.background, "primary");
  assert.equal(play.n.borderRadius, "full");
  assert.equal(play.n.children[0].icon, "play");
  // No scrims or bands: nothing translucent, nothing positioned but the centred play control; controls live in the AppBar.
  assert.equal(find(t, (n) => n.opacity != null).length, 0, "no opacity scrims");
  assert.equal(find(t, (n) => n.key === "hero-top").length, 0);
  assert.deepEqual(find(t, (n) => n.positioned).map((x) => x.n.positioned), [{ left: 0, right: 0, top: 0, bottom: 0 }]);
  assert.equal(find(t, (n) => n.type === "SizedBox").length, 0, "no inset spacers");
  const [hero] = find(t, (n) => n.key === "hero-edge");
  const kids = hero.n.children;
  assert.ok(find(kids[0], (n) => n.type === "Image").length === 1);
  const info = kids[1];
  assert.equal(info.padding, 16);
  assert.equal(info.children[0].style, "h2");
  assert.equal(info.children[0].maxLines, 2);
  assert.equal(info.children[1].color, "muted");
  assert.ok(find(t, (n) => n.padding === 16).length, "body sections keep 16 dp");
});

test("immersive hero: playing swaps the picture for a 16:9 video; close-video at the start of the video, AppBar unchanged", () => {
  const ctx = imm;
  const playing = ok(ui.scaffold(ctx, { body: T.title.view({ ...vm, playing: true }, ctx), back: true }));
  assert.equal(find(playing, (n) => n.type === "video" && n.aspect === "16:9").length, 1);
  assert.equal(find(playing, (n) => n.type === "Image" && n.fit === "cover").length, 0);
  const [bar] = find(playing, (n) => n.key === "hero-bar");
  assert.deepEqual(bar.n.children.map((c) => c.icon), ["close"]);
  assert.deepEqual(playing.appBar.actions.map((a) => a.icon), ["search"]);
});

test("title without the cap keeps heroCard under an AppBar", () => {
  const t = titleTree(plain);
  assert.equal(t.immersive, undefined);
  assert.equal(t.appBar.type, "AppBar");
  assert.equal(find(t, (n) => n.type === "heroCard").length, 1);
});

test("TV path unchanged", () => {
  const t = titleTree(tv);
  assert.equal(t.immersive, true);
  assert.equal(find(t, (n) => n.type === "heroCard" || n.key === "hero-edge").length, 0);
});

test("home root on phone: merged AppBar with Close, search at the end, bottom NavigationBar with all 5 tabs", () => {
  const hv = { hero: { id: "tt1", title: "H", year: 2025, text: "x", vid: "vi1", image: "https://x.test/h.jpg" }, rows: [], born: [], news: [] };
  const tabs = [1, 2, 3, 4, 5].map((i) => ({ id: "t" + i, label: ["T" + i, "T" + i], icon: "home" }));
  const t = ok(ui.scaffold(imm, { body: home.view(hv, imm), tabs, currentTab: "t1" }));
  assert.equal(t.immersive, undefined);
  assert.equal(t.bottomNavigationBar.items.length, 5);
  assert.equal(t.appBar.title, "KIMDb");
  assert.deepEqual(t.appBar.leading.onPressed, { close: true });
  assert.deepEqual(t.appBar.actions.map((a) => a.icon), ["search"]);
  assert.equal(t.onBack, undefined, "system Back closes on Inicio");
});

test("other root tab: bar shows the tab's name with Back to Inicio (button and system Back)", () => {
  const tabs = [{ id: "home", label: ["Inicio", "Home"] }, { id: "rankings", label: ["Rankings", "Rankings"] }, { id: "news", label: ["Noticias", "News"] }];
  for (const ctx of [plain, imm]) {
    const t = ok(ui.scaffold(ctx, { body: ui.textBlock(null, "x"), tabs, currentTab: "news" }));
    assert.equal(t.appBar.title, "Noticias");
    assert.equal(t.appBar.titleEn, "News");
    assert.equal(t.appBar.leading.icon, "arrow_back");
    assert.deepEqual(t.appBar.leading.onPressed, { event: "tab", arg: "home" });
    assert.deepEqual(t.onBack, { event: "tab", arg: "home" });
    assert.equal(t.bottomNavigationBar.value, "news");
  }
});

test("body scroll key is per route: same route same key, different routes differ", () => {
  const { vmKey } = { vmKey: (r, p) => r + ":" + JSON.stringify(p) };
  const k = (route, params, ctx = plain) => ui.scaffold(ctx, { body: ui.textBlock(null, "x"), back: true, scrollId: vmKey(route, params) }).body.key;
  assert.ok(k("title", { id: "a" }));
  assert.equal(k("title", { id: "a" }), k("title", { id: "a" }));
  assert.notEqual(k("title", { id: "a" }), k("person", { id: "a" }));
  assert.notEqual(k("title", { id: "a" }), k("title", { id: "b" }));
  assert.match(k("title", { id: "a" }), /^[A-Za-z0-9._~-]{1,128}$/);
  assert.match(ui.scrollKey("x".repeat(400)), /^[A-Za-z0-9._~-]{1,128}$/);
  assert.equal(k("title", { id: "a" }, imm), k("title", { id: "a" }, plain));
});

test("title section links: 2-column grid of pill buttons with nav", () => {
  for (const ctx of [plain, imm, tv]) {
    const t = ok(ui.scaffold(ctx, { body: T.title.view(vm, ctx), back: true }));
    const [g] = find(t, (n) => n.type === "Row" && n.wrap && n.children.every((c) => c.type === "Button" && c.key?.startsWith("links-")));
    assert.ok(g, "link grid");
    const routes = g.n.children.map((c) => JSON.parse(c.onPressed.arg).route);
    for (const r of ["titleReviews", "titleAwards", "titleTrivia", "titleParents", "titleSpecs", "titleNews", "titleLists"]) assert.ok(routes.includes(r), r);
    assert.equal(new Set(g.n.children.map((c) => c.key)).size, g.n.children.length);
    for (const c of g.n.children) assert.equal(c.span.compact, 6);
  }
});

test("inline trailer: play control, then one video and no hero Image, stop restores", async () => {
  assert.ok(vm.trailer);
  const route = { name: "title", params: { id: "tt0133093" } };
  const { vmKey, saveVm } = await import("../src/screen/state.js");
  const key = vmKey(route.name, route.params);
  let state = { vm: { [key]: vm }, order: [key] };
  const run = async (name) => { const a = await TM.events[name]({ name, state, route }); state = { ...state, vm: { ...state.vm, ...a.state.vm } }; return state.vm[key]; };
  const heroImgs = (t) => find(t, (n) => n.type === "Image" && (n.fit === "cover" || n.type === "heroCard"));
  for (const ctx of [plain, imm, tv]) {
    const idle = ok(ui.scaffold(ctx, { body: T.title.view({ ...vm, playing: false }, ctx), back: true }));
    assert.ok(JSON.stringify(idle).includes("titlePlay"));
    assert.equal(find(idle, (n) => n.type === "video").length, 0);
    const playing = ok(ui.scaffold(ctx, { body: T.title.view({ ...vm, playing: true }, ctx), back: true }));
    const vids = find(playing, (n) => n.type === "video");
    assert.equal(vids.length, 1);
    assert.match(vids[0].n.source.ref, /^video:vi/);
    assert.equal(vids[0].n.aspect, "16:9");
    assert.ok(JSON.stringify(playing).includes("titleStop"));
    if (ctx === imm || ctx === tv) assert.equal(heroImgs(playing).length, 0, "no hero image while playing");
  }
  assert.equal((await run("titlePlay")).playing, true);
  assert.equal((await run("titleStop")).playing, false);
});

test("title without trailer: no play control", () => {
  for (const ctx of [plain, imm, tv]) assert.ok(!JSON.stringify(ok(ui.scaffold(ctx, { body: T.title.view({ ...vm, trailer: undefined }, ctx), back: true }))).includes("titlePlay"));
});

test("reopening a title via nav never resumes the trailer", async () => {
  const { screenEvent, register } = await import("../src/screen/index.js");
  const { routes, events } = TM;
  register({ tabs: [{ id: "a", label: ["A", "A"], order: 1, load: async () => ({}), view: () => ui.empty(["v", "v"]) }], routes: { ...routes, title: { ...routes.title, load: async () => vm } }, events });
  const params = { id: "tt0133093" };
  const route = { name: "title", params };
  let r = await screenEvent({ name: "nav", arg: { route: "title", params }, state: {}, route: { name: "main" } });
  let state = { ...r.state };
  r = await screenEvent({ name: "titlePlay", state, route });
  state = { ...state, vm: { ...state.vm, ...r.state.vm } };
  assert.equal(Object.values(state.vm).find((v) => v?.trailer).playing, true);
  r = await screenEvent({ name: "nav", arg: { route: "title", params }, state, route: { name: "person", params: {} } });
  state = { ...state, vm: { ...state.vm, ...r.state.vm } };
  const tree = ok(ui.scaffold(imm, { body: T.title.view(Object.values(state.vm).find((v) => v?.trailer), imm), back: true }));
  assert.equal(find(tree, (n) => n.type === "video").length, 0);
  assert.ok(find(tree, (n) => n.type === "Image" && n.fit === "cover").length);
});
