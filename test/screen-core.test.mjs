import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";

globalThis.kino = { lang: "es" };
const { screen, screenEvent, register } = await import("../src/screen/index.js");
const { vmKey, pruneState, saveVm, tabKey } = await import("../src/screen/state.js");
const ui = await import("../src/screen/ui.js");

const ok = (node, device = "phone") => {
  const r = checkScreenTree(node, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree, "tree dropped");
  return r;
};
const items = (n) => Array.from({ length: n }, (_, i) => ({ id: "tt" + String(1000000 + i), title: "T" + i, kind: "movie", year: 2000, poster: "https://x.test/p.jpg" }));
const fake = {
  tabs: [
    { id: "b", label: ["B", "B"], order: 2, load: async () => ({ n: 2 }), view: (vm) => ui.textBlock(null, "b" + vm.n) },
    { id: "a", label: ["A", "A"], order: 1, load: async () => ({ n: 1 }), view: (vm) => ui.titleRow(["Fila", "Row"], items(3)) },
  ],
  routes: {
    x: { load: async (p) => ({ id: p.id, pad: "z".repeat(8 * 1024) }), view: (vm) => ui.textBlock(["X", "X"], vm.id), more: async (vm) => ({ ...vm, more: true }) },
    title: { load: async () => ({}), view: () => ui.empty(["v", "v"]) },
  },
  events: { fooBar: async () => ({ toast: "hi" }) },
};
register(fake);
const ctxs = ["phone", "tv"].map((device) => ({ device, size: { widthClass: "compact" }, lang: "es", caps: ["immersive", "focusDetails"], state: {}, route: { name: "main", params: {} } }));

test("screen() validates on phone and tv (loading, loaded, pushed)", async () => {
  for (const ctx of ctxs) {
    ok(await screen(ctx));
    const state = (await screenEvent({ name: "open", ...ctx })).state;
    const loaded = await screen({ ...ctx, state: { ...state } });
    ok(loaded);
    const pushed = await screenEvent({ name: "nav", arg: { route: "x", params: { id: "1" } }, ...ctx, state });
    ok(await screen({ ...ctx, state: { ...state, ...pushed.state }, route: { name: "x", params: { id: "1" } } }));
    ok(await screen({ ...ctx, state, route: { name: "x", params: { id: "gone" } } })); // pruned -> error view
  }
});

test("default tab is the lowest order; tab event switches", async () => {
  const open = await screenEvent({ name: "open", state: {}, route: { name: "main" } });
  assert.equal(open.state.tab, "a");
  const sw = await screenEvent({ name: "tab", arg: "b", state: open.state, route: { name: "main" } });
  assert.equal(sw.state.tab, "b");
  assert.ok(sw.state.vm[vmKey("main:b", {})]);
});

test("nav pushes and stores the vm", async () => {
  const a = await screenEvent({ name: "nav", arg: { route: "x", params: { id: "1" } }, state: {}, route: { name: "main" } });
  assert.equal(a.route.push, "x");
  assert.ok(a.state.vm[vmKey("x", { id: "1" })]);
  assert.equal(vmKey("x", { a: 1, b: 2 }), vmKey("x", { b: 2, a: 1 }));
});

test("open with route.args pushes that route", async () => {
  const a = await screenEvent({ name: "open", state: {}, route: { name: "main", params: {}, args: { route: "x", params: { id: "2" } } } });
  assert.equal(a.route.push, "x");
  assert.ok(a.state.vm[vmKey("x", { id: "2" })]);
  assert.ok(a.state.vm[vmKey("main:a", {})]);
});

test("nav accepts the JSON-string arg that navTap emits", async () => {
  const a = await screenEvent({ name: "nav", arg: ui.navTap("x", { id: "7" }).arg, state: {}, route: { name: "main" } });
  assert.equal(a.route.push, "x");
  assert.ok(a.state.vm[vmKey("x", { id: "7" })]);
});

test("more, back and feature events", async () => {
  const s = (await screenEvent({ name: "nav", arg: { route: "x", params: { id: "1" } }, state: {}, route: { name: "main" } })).state;
  const m = await screenEvent({ name: "more", arg: { route: "x", params: { id: "1" } }, state: s, route: { name: "x", params: { id: "1" } } });
  assert.equal(m.state.vm[vmKey("x", { id: "1" })].more, true);
  assert.deepEqual((await screenEvent({ name: "back", state: s })).route, { pop: true });
  assert.equal((await screenEvent({ name: "fooBar", state: {} })).toast, "hi");
});

test("un error con userMessage se muestra tal cual en el toast", async () => {
  const bad = { routes: { bad: { load: async () => { throw Object.assign(new Error("x"), { userMessage: "IMDb no respondió." }); }, view: () => ui.empty(["v", "v"]) } } };
  register(bad);
  try {
    const r = await screenEvent({ name: "nav", arg: { route: "bad", params: {} }, state: {}, route: { name: "main" } });
    assert.equal(r.toast, "IMDb no respondió.");
  } finally { register(fake); }
  assert.match((await screenEvent({ name: "nav", arg: { route: "x", params: { id: "1" } }, state: {}, route: { name: "main" } })).state ? "ok" : "", /ok/);
});

// Kino merges a patch key by key, null removes a key (screens.en.md:430).
const merge = (state, patch) => {
  const out = { ...state };
  for (const [k, v] of Object.entries(patch)) if (v === null) delete out[k]; else out[k] = v;
  return out;
};

test("state stays <= 48 KB over 15 navigations and keeps the current vm", async () => {
  let state = {};
  for (let i = 0; i < 15; i++) {
    const params = { id: String(i) };
    const ans = await screenEvent({ name: "nav", arg: { route: "x", params }, state, route: { name: "main" } });
    state = merge(state, ans.state);
    assert.ok(JSON.stringify(state).length <= 48 * 1024, "size " + JSON.stringify(state).length);
    assert.ok(state.vm[vmKey("x", params)], "current vm kept");
  }
  assert.ok(Object.values(state.vm).filter(Boolean).length < 15);
});

test("pruneState keeps keepKeys even when over budget", () => {
  const vm = { a: { p: "z".repeat(30000) }, b: { p: "z".repeat(30000) } };
  const patch = pruneState({ vm, order: ["a", "b"] }, ["a"]);
  assert.equal(patch.vm.b, null);
  assert.ok(patch.vm.a);
});

test("titleRow caps at 60 titleCards, each tap is nav", () => {
  const row = ui.titleRow(["F", "R"], items(80));
  ok(row);
  const cards = row.children[1].children[0].children;
  assert.equal(cards.length, 60);
  assert.ok(cards.every((c) => c.type === "titleCard" && c.onTap.event === "nav" && JSON.parse(c.onTap.arg).route === "title"));
});

test("every ui builder validates on phone and tv", () => {
  for (const ctx of ctxs) {
    const body = ui.titleRow(["F", "R"], items(5), { more: { event: "more" } });
    const nodes = [
      ui.scaffold(ctx, { body, tabs: [{ id: "a", label: ["A", "A"] }, { id: "b", label: ["B", "B"] }], currentTab: "a" }),
      ui.scaffold(ctx, { body, back: true }),
      ui.scaffold(ctx, { body: ui.titleGridView(items(80), { onEndReached: { event: "more" }, loadingMore: true }) }),
      ui.titleGridView(items(4), { done: true }),
      ui.personRow(["Reparto", "Cast"], [{ id: "nm0000001", name: "Ann Lee", image: "https://x.test/a.jpg", subtitle: "Rol" }, { id: "nm0000002", name: "Bo" }]),
      ui.hero(ctx, { image: "https://x.test/b.jpg", title: "Peli", subtitle: "2020", text: "Sinopsis", chips: ["Drama"], buttons: [ui.watchButton("tt0000001", "movie"), ui.button(["Tráiler", "Trailer"], "trailer")] }),
      ui.hero(ctx, { title: "Sin imagen" }),
      ui.button(["Hola", "Hi"], "x", { primary: true }), ui.button(["Hola", "Hi"], "x"),
      ui.chipsBar([{ id: "m", label: ["Pelis", "Movies"] }, { id: "s", label: "Series" }], "m", "rankingsPick"),
      ui.entryList([{ title: "Uno", subtitle: "s", onTap: ui.navTap("list", { id: "1" }) }, { title: ["Dos", "Two"], onTap: "x" }]),
      ui.textBlock(["T", "T"], "texto"), ui.textBlock(null, "solo"),
      ui.skeleton(), ui.empty(["Nada", "Nothing"]), ui.errorView(["Falló", "Failed"]),
    ];
    for (const n of nodes) ok(n);
  }
  const tap = ui.navTap("title", { id: "tt1" });
  assert.equal(tap.event, "nav");
  assert.deepEqual(JSON.parse(tap.arg), { route: "title", params: { id: "tt1" } });
});

test("feature events get an object arg; tap() is a valid onTap", async () => {
  let got;
  register({ ...fake, events: { fooArg: async (ev) => { got = ev.arg; return null; } } });
  await screenEvent({ name: "fooArg", arg: ui.tap("x", { a: 1 }).arg, state: {} });
  assert.deepEqual(got, { a: 1 });
  await screenEvent({ name: "fooArg", arg: "plain", state: {} });
  assert.equal(got, "plain");
  register(fake);
  assert.deepEqual(ui.tap("y"), { event: "y" });
  ok({ type: "Text", text: "hi", onTap: ui.tap("x", { a: 1 }) });
});

test("root vm survives deep navigation; missing root shows a retry, not a skeleton", async () => {
  let state = (await screenEvent({ name: "open", state: {}, route: { name: "main" } })).state;
  let route = { name: "main" };
  for (let i = 0; i < 15; i++) {
    const params = { id: String(i) };
    const ans = await screenEvent({ name: "nav", arg: ui.navTap("x", params).arg, state, route });
    state = merge(state, ans.state);
    route = { name: "x", params };
  }
  assert.ok(state.vm[tabKey("a")], "root vm kept");
  const gone = merge(state, { vm: { ...state.vm, [tabKey("a")]: null } });
  const tree = JSON.stringify(await screen({ ...ctxs[0], state: gone }));
  assert.ok(tree.includes('"retry"') && !tree.includes("Skeleton"));
});

test("saveVm stores newest, keeps current tab and current route", async () => {
  const s0 = (await screenEvent({ name: "open", state: {}, route: { name: "main" } })).state;
  let state = s0;
  for (let i = 0; i < 12; i++) state = merge(state, saveVm(state, vmKey("x", { i }), { pad: "z".repeat(8 * 1024) }, [vmKey("x", { i: 0 })]));
  assert.ok(state.vm[tabKey("a")] && state.vm[vmKey("x", { i: 0 })] && state.vm[vmKey("x", { i: 11 })]);
  assert.ok(JSON.stringify(state).length <= 48 * 1024);
});

test("open on a non-main route loads it; unknown args.route keeps the root", async () => {
  const a = await screenEvent({ name: "open", state: {}, route: { name: "x", params: { id: "5" } } });
  assert.ok(a.state.vm[vmKey("x", { id: "5" })]);
  assert.equal(a.route, undefined);
  const b = await screenEvent({ name: "open", state: {}, route: { name: "main", args: { route: "nope" } } });
  assert.ok(b.state.vm[tabKey("a")]);
  assert.equal(b.route, undefined);
});

test("two entryLists, titleRows, personRows and grids have no duplicate keys", () => {
  const keys = [];
  const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === "object") { if (n.key) keys.push(n.key); Object.values(n).forEach(walk); } };
  const e = [{ title: "a", onTap: "x" }, { title: "b", onTap: "x" }];
  const tree = { type: "Column", children: [
    ui.entryList(e, { key: "one" }), ui.entryList(e, { key: "two" }),
    ui.titleRow(["Fila A", "Row A"], items(3)), ui.titleRow(["Fila B", "Row B"], items(3)),
    ui.personRow(["Reparto", "Cast"], [{ id: "n1", name: "A" }]), ui.personRow(["Equipo", "Crew"], [{ id: "n1", name: "A" }]),
    ui.titleGridView(items(3)),
  ] };
  walk(tree);
  assert.equal(new Set(keys).size, keys.length, "duplicate keys: " + keys.join());
  ok(tree);
});

test("open de una ruta (desde el Inicio de Kino) carga raíz y ruta en paralelo; si la raíz falla, la ruta se abre igual", async () => {
  const log = [];
  const gate = [];
  const slow = (name, v) => () => new Promise((res) => { log.push("start " + name); gate.push(() => res(v)); });
  register({
    tabs: [{ id: "a", label: ["A", "A"], load: slow("tab", { n: 1 }), view: () => ui.empty(["v", "v"]) }],
    routes: { y: { load: slow("route", { id: "y" }), view: () => ui.empty(["v", "v"]) } },
  });
  try {
    const p = screenEvent({ name: "open", route: { args: { route: "y", params: {} } }, state: {} });
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(log, ["start tab", "start route"], "both requests in flight before either finishes");
    gate.forEach((g) => g());
    const ans = await p;
    assert.ok(ans.state.vm[vmKey("y", {})] && ans.state.vm[tabKey("a")]);
    assert.deepEqual(ans.route, { push: "y", params: {} });
    // failing root: the route still opens
    register({
      tabs: [{ id: "a", label: ["A", "A"], load: async () => { throw new Error("root"); }, view: () => ui.empty(["v", "v"]) }],
      routes: { y: { load: async () => ({ id: "y" }), view: () => ui.empty(["v", "v"]) } },
    });
    const ok2 = await screenEvent({ name: "open", route: { args: { route: "y", params: {} } }, state: {} });
    assert.ok(ok2.state.vm[vmKey("y", {})]);
  } finally { register(fake); }
});
