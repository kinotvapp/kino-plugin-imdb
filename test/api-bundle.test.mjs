import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { setupKino } from "./helpers.mjs";
import { API_OPS } from "../tools/trim-ops.mjs";
import { parseProvides, validateOutput } from "../sdk/protocol.mjs";

const freshKino = (fixture = "door") => setupKino({ fixture, manifestPath: "../api/kino-plugin.json" }); // its hosts and its store
const kino = await freshKino();
const api = await import("../api/plugin.js");
const own = await import("../src/plugin.js");
const readManifest = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const manifest = readManifest("../api/kino-plugin.json");
const door = parseProvides(manifest.provides)[0];
const NINE = ["cast", "fromTmdb", "fullCast", "images", "person", "search", "title", "trailer", "watch"].map((n) => "proto_imdb_" + n);

const CALLS = [
  ["title", { id: "tt0133093" }], ["cast", { id: "tt0133093" }], ["trailer", { id: "tt0133093" }],
  ["images", { id: "tt0133093" }], ["person", { id: "nm0000206" }], ["search", { q: "matrix", year: 1999 }],
  ["watch", { id: "tt0133093" }], ["fullCast", { id: "tt0133093" }],
];
const MATRIX = { type: "movie", ids: { imdb: "tt0133093" } };

test("exporta la puerta y, para Kino, meta, metaMany y trailer", () => {
  assert.deepEqual(Object.keys(api).sort(), ["meta", "metaMany", ...NINE, "trailer"]);
});

test("las nueve llamadas funcionan desde el bundle", async () => {
  for (const [name, arg] of CALLS) {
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

test("la puerta es la de la 1.2.0 publicada: el mismo contrato y las mismas respuestas", async (t) => {
  assert.deepEqual(manifest.provides, readManifest("./fixtures/api-1.2.0/kino-plugin.json").provides);
  t.after(() => { globalThis.kino = kino; });
  t.mock.method(Date, "now", () => 1_790_000_000_000); // expiresInSeconds
  const answers = async (bundle) => {
    await freshKino(); // neither reads what the other cached
    const out = {};
    for (const [name, arg] of CALLS) out[name] = await bundle["proto_imdb_" + name](arg);
    return out;
  };
  assert.deepEqual(await answers(api), await answers(await import("./fixtures/api-1.2.0/plugin.js")));
});

test("el manifiesto: escondido, sin subir apiVersion, y tráileres por id de IMDb", () => {
  assert.equal(manifest.discoverable, false);
  assert.equal(manifest.apiVersion, 20);
  assert.equal(manifest.catalogOnly, true); // what lets `meta` go without `resolve`
  assert.deepEqual(manifest.capabilities, ["meta", "storageLarge"]); // no Home rows, no search, no screen
  assert.deepEqual(manifest.enhancements, { 40: { capabilities: ["trailer"] } });
  assert.deepEqual(manifest.trailerByIds, ["imdb"]);
});

test("meta, metaMany y trailer dan lo mismo que KIMDb, y el video sale de sus hosts", async (t) => {
  t.after(() => { globalThis.kino = kino; });
  t.mock.method(Date, "now", () => 1_790_000_000_000);
  const both = async (fixture, name, ask) => {
    await freshKino(fixture);
    const out = await api[name](ask);
    await freshKino(fixture);
    assert.deepEqual(out, await own[name](ask), name);
    return out;
  };
  const info = await both("meta", "meta", MATRIX);
  assert.ok(info.overview && info.poster && info.cast.length && info.ratings.length);
  const [row] = await both("meta", "metaMany", { titles: [MATRIX, { type: "movie", ids: { imdb: "tt0099785" } }], lang: "es" });
  assert.equal(row.title, info.title);
  const video = await both("door", "trailer", MATRIX);
  assert.ok(video.sources.length > 1);
  for (const s of video.sources) assert.ok(manifest.hosts.includes(new URL(s.url).host), s.url);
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
