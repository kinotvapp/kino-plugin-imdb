import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "screen-titlemore" });
const { screenEvent } = await import("../src/screen/index.js");
const { vmKey } = await import("../src/screen/state.js");
const T = { ...(await import("../src/screen/title.js")).routes, ...(await import("../src/screen/titlemore.js")).routes };

const ctxs = [["phone", []], ["phone", ["immersive"]], ["tv", ["immersive", "focusDetails"]]].map(([device, caps]) => ({ device, size: { widthClass: "compact" }, lang: "es", caps, state: {}, route: { name: "main", params: {} } }));
const walk = (n, f) => { if (n && typeof n === "object") { f(n); for (const v of Object.values(n)) (Array.isArray(v) ? v : [v]).forEach((x) => walk(x, f)); } };
const keysOk = (t) => { const k = []; walk(t, (n) => { if (typeof n.key === "string" && typeof n.type === "string") k.push(n.key); }); assert.equal(new Set(k).size, k.length, "duplicate keys"); };
const nodes = (n) => (n && typeof n === "object" ? 1 + Object.values(n).reduce((a, v) => a + (Array.isArray(v) ? v.reduce((b, x) => b + nodes(x), 0) : nodes(v)), 0) : 0);
const texts = (tree) => { const o = []; walk(tree, (n) => { for (const k of ["text", "title", "subtitle", "labelText"]) if (typeof n[k] === "string") o.push(n[k]); }); return o.join("\n"); };
const ok = (tree) => { const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); return tree; };
const check = (name, vm) => {
  assert.ok(JSON.stringify(vm).length <= 12 * 1024, `${name} vm ${JSON.stringify(vm).length}`);
  const trees = ctxs.map((c) => ok(T[name].view(vm, c)));
  trees.forEach((t) => { assert.ok(nodes(t) <= 600, `${name} nodes ${nodes(t)}`); keysOk(t); });
  return trees;
};
const all = async (name, params) => {
  const vm = await T[name].load(params, {});
  return { vm, trees: check(name, vm) };
};
const tapsOf = (tree) => { const o = []; walk(tree, (n) => { for (const k of ["onTap", "onPressed"]) { const a = n[k]; if (a?.event === "nav") o.push(JSON.parse(a.arg)); } }); return o; };

const MATRIX = { id: "tt0133093" };

test("rutas simples de Matrix cargan, validan y traen datos reales", async () => {
  for (const [name, re] of [
    ["titleReleases", /Estados Unidos/], ["titleAkas", /Argentina/], ["titleLocations", /Tennessee|Sydney|Australia/],
    ["titleTaglines", /Free your mind/], ["titleVersions", /DVD|cinema/i], ["titleCrazyCredits", /whatisthematrix|opening credits/], ["titleFaq", /\?/],
  ]) {
    const { vm, trees } = await all(name, MATRIX);
    assert.equal(vm.name, "Matrix", name);
    assert.ok(vm.items.length > 0, name);
    assert.match(texts(trees[0]), re, name);
  }
});

test("titleCast de Matrix: Keanu Reeves bajo un encabezado de oficio", async () => {
  const { vm, trees } = await all("titleCast", MATRIX);
  for (const t of trees) {
    const s = texts(t);
    assert.match(s, /Keanu Reeves/);
    assert.ok(s.indexOf("Reparto") >= 0 && s.indexOf("Reparto") < s.indexOf("Keanu Reeves"), "job header first");
  }
  assert.ok(vm.next, "has more");
});

test("titleSynopsis: aviso de spoilers antes del texto", async () => {
  const { vm, trees } = await all("titleSynopsis", MATRIX);
  assert.ok(vm.text.length > 500);
  const s = texts(trees[0]);
  assert.ok(s.indexOf("spoilers") >= 0 && s.indexOf("spoilers") < s.indexOf(vm.text.slice(0, 40)));
});

test("titleConnections: título tocable tt0234215", async () => {
  let vm = await T.titleConnections.load(MATRIX, {});
  for (let i = 0; i < 3 && vm.next && !vm.items.some((x) => x.id === "tt0234215"); i++) vm = await T.titleConnections.more(vm, MATRIX, {});
  const [tree] = check("titleConnections", vm);
  assert.ok(tapsOf(tree).some((a) => a.route === "title" && a.params.id === "tt0234215"));
});

test("paginadas: 'more' agrega y no repite", async () => {
  for (const name of ["titleReleases", "titleAkas", "titleLocations", "titleFaq", "titleCrazyCredits"]) {
    const vm = await T[name].load(MATRIX, {});
    if (!vm.next) continue;
    const more = await T[name].more(vm, MATRIX, {});
    assert.ok(more.items.length > vm.items.length, name);
    check(name, more);
  }
});

test("titleCast de Breaking Bad: 'more' dos veces crece sin pasar 12 KB; botón Episodios en una fila", async () => {
  const P = { id: "tt0903747" };
  let vm = await T.titleCast.load(P, {});
  const n0 = vm.items.length;
  for (let i = 0; i < 2; i++) { vm = await T.titleCast.more(vm, P, {}); check("titleCast", vm); }
  assert.ok(vm.items.length > n0);
  const [tree] = check("titleCast", vm);
  let epBtn = null;
  walk(tree, (n) => { if (n.type === "Row" && n.children?.some((c) => c.type === "Button" && /^Episodios/.test(c.labelText))) epBtn = n; });
  assert.ok(epBtn, "Episodios button in a row");
  const b = epBtn.children.find((c) => c.type === "Button");
  assert.equal(JSON.parse(b.onPressed.arg).route, "titlePersonEpisodes");
  // TV: a tappable node is one focus stop, so the Episodios button must not hang under any node with its own onTap.
  for (const t of check("titleCast", vm)) {
    let found = 0;
    const visit = (n, tapped) => {
      if (!n || typeof n !== "object") return;
      if (Array.isArray(n)) return n.forEach((x) => visit(x, tapped));
      if (n.type === "Button" && /^Episodios/.test(n.labelText || "")) { found++; assert.ok(!tapped, "Episodios under a tappable node"); }
      for (const v of Object.values(n)) visit(v, tapped || n.onTap !== undefined);
    };
    visit(t, false);
    assert.ok(found > 0);
  }
  // keep paging until it stops: the tree stays within 600 nodes (check) in all three contexts
  for (let i = 0; i < 10 && vm.next; i++) { vm = await T.titleCast.more(vm, P, {}); check("titleCast", vm); }
  assert.ok(!vm.next || vm.items.length > n0);
});

test("titlePersonEpisodes de Bryan Cranston lista episodios", async () => {
  const { vm, trees } = await all("titlePersonEpisodes", { id: "tt0903747", nm: "nm0186505" });
  assert.ok(vm.items.length >= 10);
  assert.match(texts(trees[0]), /Bryan Cranston/);
  assert.ok(tapsOf(trees[0]).some((a) => a.route === "title"));
  if (vm.next) assert.ok((await T.titlePersonEpisodes.more(vm, { id: "tt0903747", nm: "nm0186505" }, {})).items.length > vm.items.length);
});

test("la ficha muestra Dónde verlo con un onTap go.url y la grilla trae las 10 entradas", async () => {
  const { vm, trees } = await all("title", MATRIX);
  assert.ok(vm.watch?.length, "watch groups");
  for (const t of trees) {
    let url = null; walk(t, (n) => { if (n.onTap?.go?.url) url = n.onTap.go.url; });
    assert.match(url?.href || "", /^https:\/\//);
    assert.match(texts(t), /Dónde verlo/);
    const routes = tapsOf(t).map((a) => a.route);
    for (const r of ["titleCast", "titleReleases", "titleAkas", "titleLocations", "titleTaglines", "titleSynopsis", "titleConnections", "titleVersions", "titleCrazyCredits", "titleFaq"]) assert.ok(routes.includes(r), r);
  }
});

test("sin opciones de dónde verlo la sección no aparece", async () => {
  const { vm } = await all("title", MATRIX);
  const { watch, ...bare } = vm;
  const s = JSON.stringify(T.title.view(bare, ctxs[0]));
  assert.ok(!s.includes('"key":"wg0"'));
});

test("si la consulta de dónde verlo lanza, la ficha carga igual sin la sección", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: (u, init) => { if (JSON.stringify(init?.body || "").includes("TitleWatchOptionsByCategoryQuery")) throw new Error("boom"); return real.fetch(u, init); } };
  try {
    const { vm, trees } = await all("title", { id: "tt0903747" });
    assert.equal(vm.watch, undefined);
    assert.ok(vm.title);
    assert.ok(!JSON.stringify(trees[0]).includes('"key":"wg0"'));
  } finally { globalThis.kino = real; }
});

test("'more' del router abre titleCast con la ruta registrada", async () => {
  const route = { name: "titleCast", params: MATRIX };
  const key = vmKey(route.name, route.params);
  const vm = await T.titleCast.load(MATRIX, {});
  const r = await screenEvent({ name: "more", arg: { route: "titleCast", params: MATRIX }, state: { vm: { [key]: vm } }, route, device: "phone", lang: "es" });
  assert.ok(r.state.vm[key].items.length > vm.items.length);
});

test("si la consulta de dónde verlo no responde, la ficha carga dentro del presupuesto sin la sección", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: (u, init) => (JSON.stringify(init?.body || "").includes("TitleWatchOptionsByCategoryQuery") ? new Promise(() => {}) : real.fetch(u, init)) };
  const t0 = Date.now();
  try {
    const vm = await T.title.load({ id: "tt0903747" }, {});
    assert.ok(Date.now() - t0 < 6000, `took ${Date.now() - t0} ms`);
    assert.equal(vm.watch, undefined);
    assert.ok(vm.title && vm.cast.length);
  } finally { globalThis.kino = real; }
});

test("titleCast carga aunque falle la consulta del nombre", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: (u, init) => { if (JSON.stringify(init?.body || "").includes("titleText{text}")) throw new Error("boom"); return real.fetch(u, init); } };
  try {
    const vm = await T.titleCast.load(MATRIX, {});
    assert.ok(vm.items.length > 0);
    assert.equal(vm.name, "");
  } finally { globalThis.kino = real; }
});

test("titleSynopsis de Matrix: Continuar lleva a la segunda parte, con el final, y el vm cabe en 12 KB", async () => {
  const { vm, trees } = await all("titleSynopsis", MATRIX);
  assert.equal(vm.p, 0);
  assert.ok(vm.parts >= 2);
  for (const t of trees) { assert.match(texts(t), /Parte 1 de/); assert.match(texts(t), /Continuar/); }
  const v2 = await T.titleSynopsis.more(vm, MATRIX, {});
  const trees2 = check("titleSynopsis", v2);
  assert.equal(v2.p, 1);
  assert.notEqual(v2.text, vm.text);
  assert.ok(v2.text.length > 500);
  for (const t of trees2) { assert.doesNotMatch(texts(t), /Continuar/); assert.match(texts(t), /Parte 2 de/); }
  assert.equal((await T.titleSynopsis.more(v2, MATRIX, {})).p, 1);
});
