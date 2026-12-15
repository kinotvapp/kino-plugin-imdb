import { test } from "node:test";
import assert from "node:assert/strict";

// Synthetic IMDb that never runs out of pages (and repeats one id on every page): paging must stop at the cap.
let seq = 0;
const title = (n) => ({
  id: "tt" + String(1000000 + n), ignoreUseGetUserPreferredTitleTxt: { text: "Title " + n }, releaseYear: { startYear: 2000 },
  primaryImage: { url: `https://m.media-amazon.com/images/M/MV5B${"x".repeat(60)}${n}._V1_.jpg` }, ratingsSummary: { aggregateRating: 7.5 },
  titleType: { id: "movie", canHaveEpisodes: false },
});
const page = () => Array.from({ length: 50 }, (_, i) => (i === 0 ? title(0) : title(++seq)));
const answer = (q) => {
  if (q.includes("titleChartRankings")) return { titleChartRankings: { edges: Array.from({ length: 250 }, (_, i) => ({ node: { item: title(i + 1) } })) } };
  if (q.includes("list(id")) return { list: { name: { originalText: "L" }, items: { total: 9999, pageInfo: { hasNextPage: true, endCursor: "c" }, edges: page().map((t) => ({ node: { listItem: { __typename: "Title", ...t } } })) } } };
  if (q.includes("news")) return { news: { pageInfo: { hasNextPage: true, endCursor: "c" }, edges: page().map((t, i) => ({ node: { id: "ni" + (i === 0 ? 0 : ++seq), articleTitle: { plainText: "N" }, date: "2026-12-15", source: { homepage: { label: "S" } } } })) } };
  throw new Error("unexpected query " + q.slice(0, 60));
};
globalThis.kino = {
  lang: "es", log() {}, config: { get: () => undefined }, storage: { get: () => null, set() {} },
  error: (code, message, o) => Object.assign(new Error(message), { code, ...o }),
  fetch: async (url, init) => ({ ok: true, status: 200, json: () => ({ data: answer(init.body.json.query) }) }),
};
const { routes: T } = await import("../src/screen/title.js");
const { routes: H } = await import("../src/screen/home.js");
const { tabs: N } = await import("../src/screen/news.js");

const check = (vm, label) => {
  assert.ok(JSON.stringify(vm).length <= 40 * 1024, `${label} vm ${JSON.stringify(vm).length}`);
  assert.equal(vm.next, undefined, `${label}: next must be gone at the cap`);
  const ids = vm.items.map((i) => i.id);
  assert.equal(new Set(ids).size, ids.length, `${label}: duplicated ids`);
};

test("list: al paginar hasta el tope el vm queda <= 40 KB, sin next ni ids repetidos", async () => {
  let vm = await T.list.load({ id: "ls1" });
  for (let i = 0; i < 10 && vm.next; i++) vm = await T.list.more(vm, { id: "ls1" });
  assert.equal(vm.items.length, 200);
  check(vm, "list");
  assert.equal(T.list.view(vm).done, true);
  assert.equal(T.list.view(vm).onEndReached, undefined);
  assert.ok(T.list.view(vm).items.length && JSON.stringify(T.list.view(vm)).includes("https://m.media-amazon.com/images/M/"));
});

test("grid: tope 200 sin next ni ids repetidos", async () => {
  let vm = await H.grid.load({ rowId: "top250movies" });
  for (let i = 0; i < 10 && vm.next; i++) vm = await H.grid.more(vm, { rowId: "top250movies" });
  assert.equal(vm.items.length, 200);
  check(vm, "grid");
});

test("noticias: más páginas no repiten ids y al tope termina", async () => {
  let vm = await N[0].load({});
  for (let i = 0; i < 10 && !vm.done; i++) vm = await N[0].more(vm, {});
  assert.equal(vm.done, true);
  assert.equal(new Set(vm.items.map((i) => i.id)).size, vm.items.length);
  assert.ok(vm.items.length <= 100);
});
