import { test, after } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";
import { checkScreenTree } from "../sdk/screen.mjs";

// Replay matches by request, and BornToday/ComingSoon embed today's date: pin the clock to the recording instant.
const NOW = Date.parse("2026-12-15T12:00:00Z");
const realNow = Date.now;
Date.now = () => NOW;
after(() => { Date.now = realNow; });
await setupKino({ fixture: "screen-tabs" });
const { screen, screenEvent } = await import("../src/screen/index.js");
const { tabKey, vmKey } = await import("../src/screen/state.js");
const { splitSuggest } = await import("../src/screen/search.js");

const ok = (node) => {
  const r = checkScreenTree(node, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree, "tree dropped");
};
const base = { size: { widthClass: "compact" }, lang: "es", caps: ["immersive", "focusDetails"], route: { name: "main", params: {} } };
const ctxs = ["phone", "tv"].map((device) => ({ ...base, device }));
const merge = (state, patch) => {
  const out = { ...state };
  for (const [k, v] of Object.entries(patch)) if (v === null) delete out[k]; else out[k] = v;
  return out;
};
const open = async (tab, ctx) => {
  const ans = await screenEvent({ name: "open", ...ctx, state: { tab } });
  return merge({}, ans.state);
};

test("cada pestaña: load + view validan en teléfono y TV, vm <= 12 KB", async () => {
  for (const tab of ["home", "rankings", "search"]) {
    for (const ctx of ctxs) {
      const state = await open(tab, ctx);
      const vm = state.vm[tabKey(tab)];
      assert.ok(vm, tab + " vm");
      assert.ok(JSON.stringify(vm).length <= 12 * 1024, `${tab} vm ${JSON.stringify(vm).length}`);
      ok(await screen({ ...ctx, state }));
    }
  }
});

test("Inicio tiene >= 6 secciones", async () => {
  const state = await open("home", ctxs[0]);
  const vm = state.vm[tabKey("home")];
  assert.ok(vm.born.length, "born today");
  assert.ok(vm.rows.some((r) => r.id === "comingsoon"), "comingsoon row");
  const n = vm.rows.length + (vm.hero ? 1 : 0) + (vm.born?.length ? 1 : 0) + (vm.news?.length ? 1 : 0);
  assert.ok(n >= 6, "secciones " + n);
});

test("grid: Ver más carga y pagina por cursor", async () => {
  const state = await open("home", ctxs[0]);
  const nav = await screenEvent({ name: "nav", arg: JSON.stringify({ route: "grid", params: { rowId: "popularmovies" } }), ...ctxs[0], state });
  const key = vmKey("grid", { rowId: "popularmovies" });
  const vm = nav.state.vm[key];
  assert.ok(vm.items.length >= 20);
  for (const ctx of ctxs) {
    const tree = await screen({ ...ctx, state: merge(state, nav.state), route: { name: "grid", params: { rowId: "popularmovies" } } });
    ok(tree);
    const s = JSON.stringify(tree);
    const lv = s.match(/"type":"ListView"[^]*?"items"/)?.[0] || "";
    assert.match(lv, /"padding":\{"compact":16,"expanded":24\}/);
    assert.match(lv, /"gap":\{"compact":12,"expanded":16\}/);
    assert.ok(!/"title":"KIMDb"/.test(s) && /"title":"[^"]+"/.test(s), "row title as heading");
    const keys = [...s.matchAll(/"key":"([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(keys).size, keys.length);
  }
  const more = await screenEvent({ name: "more", arg: JSON.stringify({ route: "grid", params: { rowId: "popularmovies" } }), ...ctxs[0], state: merge(state, nav.state) });
  assert.ok(more.state.vm[key].items.length > vm.items.length);
});

test("Rankings: chip top250tv trae series", async () => {
  const state = await open("rankings", ctxs[0]);
  const ans = await screenEvent({ name: "rankingsPick", value: "top250tv", ...ctxs[0], state });
  const vm = merge(state, ans.state).vm[tabKey("rankings")];
  assert.equal(vm.sel, "top250tv");
  assert.ok(vm.items.length >= 20 && vm.items.every((i) => i.kind === "series"));
  const people = await screenEvent({ name: "rankingsPick", value: "people", ...ctxs[0], state });
  const pvm = merge(state, people.state).vm[tabKey("rankings")];
  assert.ok(pvm.people.length >= 10);
  for (const ctx of ctxs) ok(await screen({ ...ctx, state: merge(state, people.state) }));
});

test("Buscar keanu: persona nm0000206; matrix: título Matrix", async () => {
  const state = await open("search", ctxs[0]);
  const a = await screenEvent({ name: "searchSubmit", ...ctxs[0], value: "keanu", state: { ...state, inputs: { q: "keanu" } } });
  const vm = merge(state, a.state).vm[tabKey("search")];
  assert.ok(vm.people.some((p) => p.id === "nm0000206"));
  const b = await screenEvent({ name: "searchSubmit", ...ctxs[0], state: { ...state, inputs: { q: "matrix" } } });
  const mvm = merge(state, b.state).vm[tabKey("search")];
  assert.ok(mvm.titles.some((t) => /matrix/i.test(t.title)));
  for (const ctx of ctxs) ok(await screen({ ...ctx, state: merge(state, b.state) }));
});

test("sugerencias que no son título ni persona se descartan", () => {
  const r = splitSuggest([
    { id: "tt0133093", title: "The Matrix", year: 1999, kind: "movie" },
    { id: "nm0000206", title: "Keanu Reeves" },
    { id: "co0000001", title: "Warner" },
    { id: "ls000001", title: "Lista" },
    { id: "kw0000001", title: "kw" },
  ]);
  assert.deepEqual(r.titles.map((t) => t.id), ["tt0133093"]);
  assert.deepEqual(r.people.map((p) => p.id), ["nm0000206"]);
});

test("Inicio sobrevive a un fallo parcial (nacidos hoy)", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: async (url, init) => {
    if (JSON.stringify(init?.body || "").includes("BornTodayQuery")) throw new Error("boom");
    return real.fetch(url, init);
  } };
  try {
    const state = await open("home", ctxs[0]);
    const vm = state.vm[tabKey("home")];
    assert.equal(vm.born.length, 0);
    assert.ok(vm.rows.length >= 5);
    ok(await screen({ ...ctxs[0], state }));
  } finally { globalThis.kino = real; }
});

test("una consulta de menos de 2 caracteres no busca; el campo conserva la última", async () => {
  const state = await open("search", ctxs[0]);
  assert.equal(await screenEvent({ name: "searchSubmit", ...ctxs[0], value: "k", state }), null);
  const a = await screenEvent({ name: "searchSubmit", ...ctxs[0], state: { ...state, inputs: { q: "matrix" } } });
  const s2 = merge(state, a.state);
  assert.ok(JSON.stringify(await screen({ ...ctxs[0], state: s2 })).includes('"value":"matrix"'));
});

test("phone: every root tab uses the same bottom NavigationBar, never a TabBar in the AppBar", async () => {
  const ids = ["home", "rankings", "explore", "news", "cinemas"]; // six tabs, the bar holds five (Buscar stays on the header button)
  for (const caps of [[], ["immersive"]]) {
    const ctx = { ...base, device: "phone", caps, insets: { top: 24, bottom: 16 } };
    let items;
    for (const id of ids) {
      // News/Cines have no tape here: the tab is set by hand, the bar does not depend on the body.
      const state = { ...(await open(id, ctx).catch(() => ({}))), tab: id };
      const tree = await screen({ ...ctx, state });
      ok(tree);
      const nav = tree.bottomNavigationBar;
      assert.equal(nav?.type, "NavigationBar", `${id} caps=${caps}`);
      assert.equal(nav.value, id);
      assert.equal(nav.onChanged, "tab");
      assert.equal(nav.items.length, 5);
      items ||= JSON.stringify(nav.items);
      assert.equal(JSON.stringify(nav.items), items, "same items on every tab");
      assert.ok(!JSON.stringify(tree.appBar || {}).includes("TabBar"), "no TabBar in the AppBar");
    }
  }
});

test("phone: on Buscar (6th tab) the bar's 5th slot is Buscar, selected, and Inicio stays", async () => {
  for (const caps of [[], ["immersive"]]) {
    const ctx = { ...base, device: "phone", caps, insets: { top: 24, bottom: 16 } };
    const state = { ...(await open("home", ctx)), tab: "search" };
    const nav = (await screen({ ...ctx, state })).bottomNavigationBar;
    assert.equal(nav.value, "search");
    assert.equal(nav.items.length, 5);
    assert.equal(nav.items[0].key, "home");
    assert.equal(nav.items[4].key, "search");
  }
});

test("pushed routes keep no tab bar; TV keeps its TabBar when not immersive", async () => {
  const state = await open("home", ctxs[0]);
  const nav = await screenEvent({ name: "nav", arg: JSON.stringify({ route: "grid", params: { rowId: "popularmovies" } }), ...ctxs[0], state });
  const t = await screen({ ...ctxs[0], caps: [], state: merge(state, nav.state), route: { name: "grid", params: { rowId: "popularmovies" } } });
  assert.equal(t.bottomNavigationBar, undefined);
  const tv = await screen({ ...base, device: "tv", caps: [], state });
  assert.ok(JSON.stringify(tv.appBar).includes("TabBar"));
});

test("phone root tabs: Inicio has Close, the others show their name with Back that switches to Inicio", async () => {
  const labels = { rankings: "Rankings", explore: "Explorar", news: "Noticias", cinemas: "Cines", search: "Buscar" };
  for (const caps of [[], ["immersive"]]) {
    const ctx = { ...base, device: "phone", caps };
    const homeState = await open("home", ctx);
    const home = await screen({ ...ctx, state: homeState });
    ok(home);
    assert.equal(home.immersive, undefined);
    assert.equal(home.appBar.mergeWithKinoBar, true);
    assert.equal(home.appBar.divider, false);
    assert.equal(home.body.background, "surface");
    assert.equal(home.appBar.title, "KIMDb");
    assert.deepEqual(home.appBar.leading.onPressed, { close: true });
    assert.equal(home.onBack, undefined);
    for (const [id, label] of Object.entries(labels)) {
      const state = { ...homeState, tab: id };
      const t = await screen({ ...ctx, state });
      ok(t);
      assert.equal(t.appBar.title, label);
      assert.equal(t.appBar.leading.icon, "arrow_back");
      assert.deepEqual(t.appBar.leading.onPressed, { event: "tab", arg: "home" });
      assert.deepEqual(t.onBack, t.appBar.leading.onPressed);
      const back = await screenEvent({ name: "tab", arg: t.appBar.leading.onPressed.arg, ...ctx, state });
      assert.equal(back.state.tab, "home");
    }
  }
});
