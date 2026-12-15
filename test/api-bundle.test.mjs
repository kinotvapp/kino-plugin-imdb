import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { setupKino } from "./helpers.mjs";
import { API_OPS } from "../tools/build-api.mjs";
import { parseProvides, validateOutput } from "../sdk/protocol.mjs";

const kino = await setupKino({ fixture: "door", manifestPath: "../api/kino-plugin.json" }); // its hosts and its 256 KB store
const api = await import("../api/plugin.js");
const manifest = JSON.parse(readFileSync(new URL("../api/kino-plugin.json", import.meta.url), "utf8"));
const door = parseProvides(manifest.provides)[0];
const NINE = ["cast", "fromTmdb", "fullCast", "images", "person", "search", "title", "trailer", "watch"].map((n) => "proto_imdb_" + n);

test("exporta solo la puerta", () => {
  assert.deepEqual(Object.keys(api).sort(), NINE);
});

test("las nueve llamadas funcionan desde el bundle", async () => {
  const calls = [
    ["title", { id: "tt0133093" }], ["cast", { id: "tt0133093" }], ["trailer", { id: "tt0133093" }],
    ["images", { id: "tt0133093" }], ["person", { id: "nm0000206" }], ["search", { q: "matrix", year: 1999 }],
    ["watch", { id: "tt0133093" }], ["fullCast", { id: "tt0133093" }],
  ];
  for (const [name, arg] of calls) {
    const out = await api["proto_imdb_" + name](arg);
    const v = validateOutput(door.calls[name].output, door.types, out);
    assert.ok(v.ok, name + ": " + v.message);
    assert.ok(out && (Array.isArray(out) ? out.length : Object.keys(out).length), name + " vacío");
  }
});

test("fromTmdb funciona desde el bundle", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, meta: async () => ({ ids: { imdb: "tt0133093" } }) };
  try {
    const out = await api.proto_imdb_fromTmdb({ tmdb: 603, kind: "movie" });
    assert.ok(validateOutput(door.calls.fromTmdb.output, door.types, out).ok);
    assert.deepEqual(out, { id: "tt0133093" });
  } finally { globalThis.kino = real; }
});

test("la caché guarda proyecciones pequeñas", () => {
  // Raw IMDb nodes were 7-36 KB each and filled the 256 KB store after a handful of titles.
  const keys = kino.storage.keys().filter((k) => k.startsWith("imdb.door."));
  assert.ok(keys.length >= 2, keys.join());
  for (const k of keys) assert.ok(Buffer.byteLength(kino.storage.get(k)) < 8000, k);
});

test("es liviano", () => {
  const url = new URL("../api/plugin.js", import.meta.url);
  assert.ok(statSync(url).size < 80000);
  const src = readFileSync(url, "utf8");
  assert.ok(!src.includes("TitleVideosQuery"));
  const OPS = API_OPS;
  for (const op of OPS) assert.ok(src.includes(op), op);
  assert.equal(new Set(src.match(/\b\w+Query\b/g)).size, OPS.length);
});

test("el manifiesto raíz ya no provee", () => {
  const root = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8"));
  assert.equal(root.provides, undefined);
});
