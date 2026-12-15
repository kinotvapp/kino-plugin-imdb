import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";
import { checkScreenTree } from "../sdk/screen.mjs";

await setupKino({ fixture: "screen-person" });
const { routes } = await import("../src/screen/person.js");

const ID = "nm0000206";
const devices = [
  { device: "phone", size: { widthClass: "compact" }, lang: "es", caps: [] },
  { device: "tv", size: { widthClass: "expanded" }, lang: "es", caps: ["immersive", "focusDetails"] },
];
const ok = (node) => {
  const r = checkScreenTree(node, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree);
  return JSON.stringify(r.tree);
};
const walk = (n, f) => { if (n && typeof n === "object") { f(n); Object.values(n).forEach((v) => walk(v, f)); } };

test("person: born 1964 Beirut, known for with onTap to title", async () => {
  const vm = await routes.person.load({ id: ID });
  assert.ok(JSON.stringify(vm).length <= 12 * 1024);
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
    assert.ok(s.includes('\\"kind\\":\\"name'));
  }
});

test("personFilmography groups by role, >= 30 titles", async () => {
  const vm = await routes.personFilmography.load({ id: ID });
  assert.ok(vm.groups.length >= 2);
  assert.ok(vm.groups.reduce((a, g) => a + g.items.length, 0) >= 30);
  assert.ok(JSON.stringify(vm).length <= 12 * 1024);
  for (const ctx of devices) ok(routes.personFilmography.view(vm, ctx));
});

for (const r of ["personBio", "personAwards", "personTrivia", "personNews"]) {
  test(r + " passes checkScreenTree", async () => {
    const vm = await routes[r].load({ id: ID });
    assert.ok(JSON.stringify(vm).length <= 12 * 1024);
    for (const ctx of devices) ok(routes[r].view(vm, ctx));
    assert.ok(!/empty/i.test(JSON.stringify(routes[r].view(vm, devices[0]))) || r === "personNews");
  });
}
