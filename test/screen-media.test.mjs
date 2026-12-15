import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "screen-media" });
const { screen, screenEvent } = await import("../src/screen/index.js");
const { vmKey } = await import("../src/screen/state.js");

const walk = (n, f) => { if (n && typeof n === "object") { f(n); for (const v of Object.values(n)) walk(v, f); } };
const all = (tree, type) => { const out = []; walk(tree, (n) => n.type === type && out.push(n)); return out; };
const ctxOf = (device, state, route) => ({ device, size: { widthClass: "compact" }, lang: "es", caps: ["immersive", "focusDetails"], state, route });
const ok = (tree) => {
  const r = checkScreenTree(tree, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree);
};
// open the route through the router, then render it on phone and TV
async function open(route, params) {
  const a = await screenEvent({ name: "nav", arg: { route, params }, state: {}, route: { name: "main" } });
  assert.equal(a.route.push, route);
  const r = { name: route, params };
  const trees = ["phone", "tv"].map((d) => ctxOf(d, a.state, r)).map((c) => screen(c));
  return { state: a.state, trees: await Promise.all(trees) };
}

test("gallery tt0133093: PageView with >=10 resized images, validates, more appends", async () => {
  const { state, trees } = await open("gallery", { kind: "title", id: "tt0133093" });
  trees.forEach(ok);
  const pv = all(trees[0], "PageView")[0];
  assert.ok(pv.children.length >= 10 && pv.children.length <= 24);
  const imgs = all(pv, "Image");
  assert.ok(imgs.length >= 10);
  assert.ok(imgs.every((i) => /UX\d+_/.test(i.url)), "resized");
  assert.ok(all(trees[0], "Text").some((x) => x.style === "h3" && x.text), "heading with owner name");
  assert.ok(all(pv, "Text").some((x) => x.style === "caption" && x.text.length > 3), "real captions");
  const key = vmKey("gallery", { kind: "title", id: "tt0133093" });
  assert.ok(state.vm[key].after, "has next page cursor");
  const m = await screenEvent({ name: "more", arg: { route: "gallery", params: { kind: "title", id: "tt0133093" } }, state, route: { name: "gallery", params: {} } });
  assert.notEqual(m.state.vm[key].images[0].u, state.vm[key].images[0].u);
  ok(await screen(ctxOf("phone", m.state, { name: "gallery", params: { kind: "title", id: "tt0133093" } })));
});

test("gallery of a person", async () => {
  const { trees } = await open("gallery", { kind: "name", id: "nm0000206" });
  trees.forEach(ok);
  assert.ok(all(trees[0], "Image").length >= 3);
});

test("videos tt0133093: >=5 entries tapping to trailer", async () => {
  const { state, trees } = await open("videos", { kind: "title", id: "tt0133093" });
  trees.forEach(ok);
  const taps = all(trees[0], "ListTile").filter((t) => JSON.parse(t.onTap.arg).route === "trailer");
  assert.ok(taps.length >= 5);
  assert.match(JSON.parse(taps[0].onTap.arg).params.videoId, /^vi\d+$/);
  assert.ok(all(trees[0], "Text").some((x) => x.style === "h3" && x.text), "heading with owner name");
});

test("videos of a person", async () => {
  const { trees } = await open("videos", { kind: "name", id: "nm0000206" });
  trees.forEach(ok);
});

test("trailer: exactly one video node with video: ref, title button", async () => {
  const v0 = await open("videos", { kind: "title", id: "tt0133093" });
  const videoId = JSON.parse(all(v0.trees[0], "ListTile")[0].onTap.arg).params.videoId;
  const { trees } = await open("trailer", { videoId });
  trees.forEach(ok);
  for (const t of trees) {
    const v = all(t, "video");
    assert.equal(v.length, 1);
    assert.equal(v[0].source.ref, "video:" + videoId);
    assert.equal(v[0].aspect, "16:9");
    assert.equal(v[0].key, "trailer");
  }
  assert.ok(all(trees[0], "Text").some((x) => x.text));
  const btn = all(trees[0], "Button").find((b) => b.onPressed?.arg && JSON.parse(b.onPressed.arg).route === "title");
  assert.ok(btn, "button to the title");
  assert.match(JSON.parse(btn.onPressed.arg).params.id, /^tt\d+$/);
});

test("trailer rejects an invalid videoId", async () => {
  await assert.rejects(() => screenEvent({ name: "nav", arg: { route: "trailer", params: { videoId: "x" } }, state: {}, route: { name: "main" } }).then((r) => { if (r.toast) throw new Error(r.toast); }));
});
