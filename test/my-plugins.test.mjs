import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

const real = await setupKino({ fixture: "screen-title" });
const { findInMyPlugins, matches, norm } = await import("../src/sources.js");
const T = (await import("../src/screen/title.js")).routes;

const walk = (n, f) => { if (n && typeof n === "object") { f(n); for (const v of Object.values(n)) (Array.isArray(v) ? v : [v]).forEach((x) => walk(x, f)); } };
const ctxs = [["phone", []], ["phone", ["immersive"]], ["tv", ["immersive", "focusDetails"]]].map(([device, caps]) => ({ device, size: { widthClass: "compact" }, lang: "es", caps, state: {}, route: { name: "main", params: {} } }));
const never = () => new Promise(() => {});
const fake = (callAll, sleep = never) => { globalThis.kino = { ...real, sleep, plugins: callAll ? { callAll } : undefined }; };
const hit = (title, extra) => ({ id: "x1", ref: "movie/x1", title, kind: "movie", year: 1999, poster: "https://p/x.jpg", ...extra });
const providers = async () => [
  { repo: "xuper-plugin/kino-plugin-latino", id: "latino", name: "Latino", ok: true, value: [hit("Matrix")] },
  { repo: "xuper-plugin/kino-plugin-other", id: "other", name: "Other", ok: true, value: [hit("Matrix Reloaded", { year: 2003 })] },
  { repo: "xuper-plugin/kino-plugin-down", id: "down", name: "Down", ok: false, code: "timeout" },
];
const ok = (tree) => { const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); return tree; };

test("matcher: accents, articles, year +-1, kind", () => {
  const w = { title: "El Señor de los Anillos", originalTitle: "The Lord of the Rings", year: 2001, kind: "movie" };
  assert.equal(norm("¡El Café, la Ñoña!"), "cafe nona");
  assert.ok(matches({ title: "Señor de Anillos", year: 2001 }, w), "inner articles dropped");
  assert.ok(matches({ title: "Lord of the Rings", year: 2002 }, w));
  assert.ok(matches({ title: "EL SEÑOR DE LOS ANILLOS", year: 2001 }, w));
  assert.ok(!matches({ title: "Lord of the Rings", year: 2004 }, w));
  assert.ok(matches({ title: "Lord of the Rings" }, w), "no year: ok");
  assert.ok(!matches({ title: "Lord of the Rings", kind: "series" }, w));
  assert.ok(matches({ title: "Lord of the Rings", kind: "movie" }, w));
});

test("findInMyPlugins: keeps the matching plugin only; asks with original title and type", async () => {
  let arg;
  fake(async (a, c, x) => { arg = [a, c, x]; return providers(); });
  const r = await findInMyPlugins({ title: "Matrix", originalTitle: "The Matrix", year: 1999, kind: "movie" });
  assert.deepEqual(arg, ["mine", "search", { q: "The Matrix", type: "movie" }]);
  assert.equal(r.length, 1);
  assert.equal(r[0].repo, "xuper-plugin/kino-plugin-latino");
  assert.equal(r[0].name, "Latino");
});

test("findInMyPlugins: retries once with the localized title when nothing came back", async () => {
  const qs = [];
  fake(async (a, c, x) => { qs.push(x.q); return x.q === "Matrix" ? providers() : []; });
  const r = await findInMyPlugins({ title: "Matrix", originalTitle: "Matrix Foo", year: 1999, kind: "movie" });
  assert.deepEqual(qs, ["Matrix Foo", "Matrix"]);
  assert.equal(r.length, 1);
});

test("findInMyPlugins never throws", async () => {
  fake(undefined);
  assert.deepEqual(await findInMyPlugins({ title: "Matrix" }), []);
  fake(async () => { const e = new Error("no"); e.code = "not_allowed"; throw e; });
  assert.deepEqual(await findInMyPlugins({ title: "Matrix" }), []);
  fake(async () => "garbage");
  assert.deepEqual(await findInMyPlugins({ title: "Matrix" }), []);
});

test("title page: section with icon + origin card, fallback button, small vm", async () => {
  fake(async () => providers());
  const vm = await T.title.load({ id: "tt0133093" }, {});
  assert.equal(vm.mine.length, 1);
  assert.equal(vm.mine[0].repo, "xuper-plugin/kino-plugin-latino");
  assert.ok(JSON.stringify(vm.mine).length < 2 * 1024);
  for (const c of ctxs) {
    const tree = ok(T.title.view(vm, c));
    const s = JSON.stringify(tree);
    assert.match(s, /Disponible en tus plugins/);
    let card, find;
    walk(tree, (n) => {
      if (n.type === "titleCard" && n.item?.origin) card = n;
      if (n.onPressed?.go?.titleByIds && n.labelText === "Ver en mis plugins") find = n;
    });
    assert.equal(card.item.origin, "xuper-plugin/kino-plugin-latino");
    assert.equal(card.item.poster, "https://raw.githubusercontent.com/xuper-plugin/kino-plugin-latino/HEAD/icon.png");
    assert.equal(find.onPressed.go.titleByIds.imdb, "tt0133093");
    assert.equal(find.icon, "search");
  }
});

test("title page without kino.plugins or with callAll rejecting: no section, still renders with the button", async () => {
  for (const f of [undefined, async () => { throw new Error("boom"); }]) {
    fake(f);
    const vm = await T.title.load({ id: "tt0133093" }, {});
    assert.equal(vm.mine, undefined);
    for (const c of ctxs) {
      const tree = ok(T.title.view(vm, c));
      const s = JSON.stringify(tree);
      assert.doesNotMatch(s, /Disponible en tus plugins/);
      assert.match(s, /Ver en mis plugins/);
      assert.match(s, /8\.7/);
    }
  }
});

test("callAll that never resolves: loadTitle returns at the cap with no mine", async () => {
  fake(never, async () => {});
  const vm = await T.title.load({ id: "tt0133093" }, {});
  assert.equal(vm.mine, undefined);
  assert.ok(vm.title);
});

test("kind: tv/anime hits become series cards; a wrong-kind hit is not matched", async () => {
  const row = (repo, kind) => ({ repo, id: repo, name: repo, ok: true, value: [{ id: "s", ref: "s", title: "Dark", kind, year: 2017 }] });
  fake(async () => [row("a/tv", "tv"), row("a/anime", "anime"), row("a/movie", "movie")]);
  const r = await findInMyPlugins({ title: "Dark", originalTitle: "Dark", year: 2017, kind: "series" });
  assert.deepEqual(r.map((x) => [x.repo, x.item.kind]), [["a/tv", "series"], ["a/anime", "series"]]);
});
