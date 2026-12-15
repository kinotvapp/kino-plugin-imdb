import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

const kino = await setupKino({ fixture: "net" });
const { op, gql, suggest, headers, sessionId, EXAMPLES } = await import("../src/net.js");

test("op devuelve datos de TitleTriviaQuery", async () => {
  const d = await op("TitleTriviaQuery", EXAMPLES.TitleTriviaQuery);
  assert.equal(d.title.id, "tt0133093");
});

test("headers y sesión anónima", () => {
  const h = headers();
  assert.equal(h["x-imdb-client-name"], "imdb-app-android");
  assert.match(h["x-amzn-sessionid"], /^\d{3}-\d{7}-\d{7}$/);
  assert.equal(sessionId(), sessionId());
});

test("FanFavoritesQuery funciona con la sesión anónima", async () => {
  const d = await op("FanFavoritesQuery", { first: 2 });
  assert.equal(d.fanPicksTitles.edges.length, 2);
});

test("suggest encuentra The Matrix", async () => {
  const r = await suggest("the matrix");
  assert.ok(r.some((x) => x.id === "tt0133093"));
});

test("HTTP 503 -> unavailable con userMessage", async () => {
  const orig = globalThis.kino;
  globalThis.kino = { ...kino, fetch: async () => ({ ok: false, status: 503, json() { throw new Error("no json"); } }) };
  try {
    await assert.rejects(op("TitleTriviaQuery", {}), (e) => e.code === "unavailable" && e.userMessage?.length > 0);
  } finally { globalThis.kino = orig; }
});

test("errors con data parcial devuelve data", async () => {
  const orig = globalThis.kino;
  globalThis.kino = { ...kino, fetch: async () => ({ ok: true, status: 200, json: () => ({ data: { title: { id: "tt1" } }, errors: [{ message: "FORBIDDEN" }] }) }) };
  try {
    assert.deepEqual(await gql("{x}"), { title: { id: "tt1" } });
  } finally { globalThis.kino = orig; }
});

test("operación desconocida -> not_found", async () => {
  await assert.rejects(op("NoExiste"), (e) => e.code === "not_found");
});
