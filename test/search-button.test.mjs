import { test, after } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";
import { checkScreenTree } from "../sdk/screen.mjs";

const NOW = Date.parse("2026-12-15T12:00:00Z");
const realNow = Date.now;
Date.now = () => NOW;
after(() => { Date.now = realNow; });
await setupKino({ fixture: "search-button" });
const { screen, screenEvent, register } = await import("../src/screen/index.js");
const search = await import("../src/screen/search.js");
const { hero } = await import("../src/screen/ui.js");
const { vmKey, tabKey } = await import("../src/screen/state.js");

const IMG = "https://m.media-amazon.com/images/M/x.jpg";
// A root tab and a pushed route, both with an edge-to-edge hero as their first block (the immersive phone path).
const heroView = (vm, ctx) => ({ type: "Column", gap: 16, children: [hero(ctx, { image: IMG, title: "T", buttons: [], ...(vm.playing ? { video: "v", stop: "stop" } : {}) }), { type: "Text", text: "body" }] });
const plainView = () => ({ type: "Column", children: [{ type: "Text", text: "body" }] });
const mod = (view) => ({
  tabs: [{ id: "a", label: ["A", "A"], order: 1, load: async () => ({}), view }, { id: "b", label: ["B", "B"], order: 2, load: async () => ({}), view }, ...search.tabs],
  routes: { deep: { load: async () => ({}), view }, ...search.routes },
  events: search.events,
});
const base = { size: { widthClass: "compact" }, lang: "es", insets: { top: 24, bottom: 16 } };
const layouts = [
  ["phone", { ...base, device: "phone", caps: [] }],
  ["phone immersive", { ...base, device: "phone", caps: ["immersive"] }],
  ["tv", { ...base, device: "tv", caps: ["immersive", "focusDetails"] }],
];
const ok = (t) => { const r = checkScreenTree(t, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); };
const walk = (n, f) => { if (n && typeof n === "object") { f(n); Object.values(n).forEach((v) => walk(v, f)); } };
const found = (t) => { const o = []; walk(t, (n) => n.type === "IconButton" && n.icon === "search" && o.push(n)); return o; };
const tapsSearch = (b) => b.onPressed.event === "nav" && JSON.parse(b.onPressed.arg).route === "search";

for (const [name, ctx] of layouts) {
  for (const view of [heroView, plainView]) {
    test(`search button on root and pushed route: ${name}, ${view === heroView ? "hero" : "plain"}`, async () => {
      register(mod(view));
      try {
        const root = await screen({ ...ctx, state: { tab: "a", vm: { [tabKey("a")]: {} } }, route: { name: "main", params: {} } });
        const deep = await screen({ ...ctx, state: { vm: { [vmKey("deep", {})]: {} } }, route: { name: "deep", params: {} } });
        for (const t of [root, deep]) {
          ok(t);
          const b = found(t);
          assert.equal(b.length, 1, "one search button");
          assert.ok(tapsSearch(b[0]));
          assert.equal(b[0].labelText, "Buscar");
          assert.equal(b[0].labelTextEn, "Search");
        }
        if (name === "phone immersive" && view === heroView) {
          const rowOf = (t) => { let row; walk(t, (n) => n.key === "hero-top" && (row = n.children[1])); return row; };
          assert.deepEqual(rowOf(root).children.map((c) => c.icon), ["search"], "alone at the start on the root");
          assert.deepEqual(rowOf(deep).children.map((c) => c.icon), ["arrow_back", "search"], "next to Back on pushed routes");
          assert.equal(rowOf(root).height, 48);
          walk(root, (n) => assert.ok(n.type !== "IconButton" || !n.positioned));
        }
        if (name === "phone") assert.deepEqual(root.appBar.actions, [found(root)[0]]);
        if (name === "phone immersive" && view === heroView) {
          const playing = await screen({ ...ctx, state: { vm: { [vmKey("deep", {})]: { playing: true } } }, route: { name: "deep", params: {} } });
          ok(playing);
          assert.equal(found(playing).length, 1);
        }
      } finally { register(); }
    });
  }
}

test("no search button on the search tab or the search route", async () => {
  register(mod(plainView));
  try {
    for (const [, ctx] of layouts) {
      const tab = await screen({ ...ctx, state: { tab: "search", vm: { [tabKey("search")]: { q: "", titles: [], people: [] } } }, route: { name: "main", params: {} } });
      ok(tab);
      assert.equal(found(tab).length, 0);
      const r = await screen({ ...ctx, state: { vm: { [vmKey("search", {})]: { q: "", titles: [], people: [] } } }, route: { name: "search", params: {} } });
      ok(r);
      assert.equal(found(r).length, 0);
      let field; walk(r, (n) => n.type === "TextField" && (field = n));
      assert.equal(field.autofocus, true, "pushed route focuses the field");
      let tf; walk(tab, (n) => n.type === "TextField" && (tf = n));
      assert.ok(!tf.autofocus, "root tab does not");
    }
  } finally { register(); }
});

test("tap opens the search route; submitting from it fills its own vm and Back returns", async () => {
  register(mod(plainView));
  try {
    const ctx = layouts[0][1];
    const nav = await screenEvent({ name: "nav", arg: JSON.stringify({ route: "search", params: {} }), ...ctx, state: { tab: "a" } });
    assert.deepEqual(nav.route, { push: "search", params: {} });
    const key = vmKey("search", {});
    assert.ok(nav.state.vm[key]);
    const state = { tab: "a", vm: nav.state.vm, inputs: { q: "matrix" } };
    const ans = await screenEvent({ name: "searchSubmit", value: "matrix", ...ctx, route: { name: "search", params: {} }, state });
    const vm = ans.state.vm[key];
    assert.ok(vm.titles.length >= 1 && /matrix/i.test(vm.titles[0].title));
    assert.equal(ans.state.vm[tabKey("search")] ?? null, null, "the tab's vm is untouched");
    const tree = await screen({ ...ctx, state: { ...state, vm: ans.state.vm }, route: { name: "search", params: {} } });
    ok(tree);
    assert.match(JSON.stringify(tree), /Matrix/);
    assert.deepEqual((await screenEvent({ name: "back", ...ctx, state })).route, { pop: true });
  } finally { register(); }
});

test("TV immersive: search sits at the start of the header, the top-end corner (Kino's Close) stays free", async () => {
  register(mod(plainView));
  try {
    const ctx = layouts[2][1];
    for (const state of [{ tab: "a", vm: { [tabKey("a")]: {} } }]) {
      const t = await screen({ ...ctx, state, route: { name: "main", params: {} } });
      const row = t.body.children[0];
      assert.equal(row.type, "Row");
      assert.equal(row.children[0].type, "IconButton");
      assert.notEqual(row.children[row.children.length - 1].type, "IconButton");
      walk(t, (n) => assert.ok(!(n.type === "IconButton" && n.positioned?.right != null)));
    }
    const d = await screen({ ...ctx, state: { vm: { [vmKey("deep", {})]: {} } }, route: { name: "deep", params: {} } });
    const row = d.body.children[0];
    assert.equal(row.children[0].icon, "search");
    assert.notEqual(row.children[row.children.length - 1].type, "IconButton");
  } finally { register(); }
});
