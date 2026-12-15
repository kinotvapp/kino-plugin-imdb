import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";
import { checkScreenTree } from "../sdk/screen.mjs";

await setupKino({ fixture: "screen-personmore" });
const { routes } = await import("../src/screen/personmore.js");
const person = await import("../src/screen/person.js");

const ID = "nm0000206";
const devices = [
  { device: "phone", size: { widthClass: "compact" }, lang: "es", caps: [] },
  { device: "phone", size: { widthClass: "compact" }, lang: "es", caps: ["immersive"] },
  { device: "tv", size: { widthClass: "expanded" }, lang: "es", caps: ["immersive", "focusDetails"] },
];
const walk = (n, f) => { if (n && typeof n === "object") { f(n); Object.values(n).forEach((v) => walk(v, f)); } };
const nodes = (t) => { let c = 0; walk(t, (n) => { if (typeof n.type === "string") c++; }); return c; };
const keys = (t) => { const o = []; walk(t, (n) => { if (typeof n.key === "string" && typeof n.type === "string") o.push(n.key); }); return o; };
const check = (name, vm) => {
  assert.ok(JSON.stringify(vm).length <= 12 * 1024, `${name} vm ${JSON.stringify(vm).length}`);
  const out = [];
  for (const ctx of devices) {
    const tree = routes[name].view(vm, ctx);
    const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 });
    assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
    assert.ok(r.tree);
    assert.ok(nodes(tree) <= 600, `${name} nodes ${nodes(tree)}`);
    const k = keys(tree);
    assert.equal(new Set(k).size, k.length, `${name} duplicate keys`);
    out.push(tree);
  }
  return out[0];
};
const grow = async (name, vm, id = ID) => {
  assert.ok(vm.after, "has a next page");
  const next = await routes[name].more(vm, { id });
  assert.ok(next.items.length > vm.items.length);
  assert.equal(new Set(next.items.map((i) => i.id)).size, next.items.length);
  check(name, next);
};

test("personQuotes: a quote card, grows with more", async () => {
  const vm = await routes.personQuotes.load({ id: ID });
  const tree = check("personQuotes", vm);
  assert.ok(vm.items.length >= 5);
  assert.match(JSON.stringify(tree), /My name can't be/);
  await grow("personQuotes", vm);
});

test("personSalaries: amount and tappable title, grows with more", async () => {
  const vm = await routes.personSalaries.load({ id: ID });
  const tree = check("personSalaries", vm);
  const tiles = []; walk(tree, (n) => n.type === "ListTile" && tiles.push(n));
  assert.ok(tiles.length >= 5);
  assert.ok(tiles.some((t) => /\$?\d[\d,]+/.test(t.title) && t.subtitle && JSON.parse(t.onTap.arg).route === "title"));
  const big = await routes.personSalaries.load({ id: "nm0000093" }); // Keanu has a single page of salaries
  check("personSalaries", big);
  await grow("personSalaries", big, "nm0000093");
});

test("personFamily: relatives with tappable people", async () => {
  const vm = await routes.personFamily.load({ id: ID });
  const tree = check("personFamily", vm);
  assert.ok(vm.groups.length >= 1);
  const tiles = []; walk(tree, (n) => n.type === "ListTile" && tiles.push(n));
  assert.ok(tiles.length >= 2);
  assert.ok(tiles.some((t) => t.onTap && JSON.parse(t.onTap.arg).route === "person"));
});

test("personFamily: no relatives gives the empty state", async () => {
  assert.equal(routes.personFamily.view({ id: ID, groups: [] }, devices[0]).type, "emptyState");
});

test("personOtherWorks: plain text without link markup, grows with more", async () => {
  const vm = await routes.personOtherWorks.load({ id: ID });
  const tree = check("personOtherWorks", vm);
  assert.ok(vm.items.length >= 5);
  assert.doesNotMatch(JSON.stringify(tree), /\[link=/);
  await grow("personOtherWorks", vm);
});

test("person page links to the four new screens", () => {
  const vm = { id: ID, name: "K", profs: [], known: [], born: null, died: null, wins: 0, noms: 0 };
  const s = JSON.stringify(person.routes.person.view(vm, devices[0]));
  for (const r of ["personQuotes", "personSalaries", "personFamily", "personOtherWorks"]) assert.ok(s.includes(r), r);
});
