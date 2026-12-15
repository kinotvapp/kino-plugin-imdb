import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setupKino } from "./helpers.mjs";
import { parseProvides, validateInput, validateOutput } from "../sdk/protocol.mjs";

await setupKino({ fixture: "door" });
const d = await import("../src/door.js");
const { pickStream, allSources } = await import("../src/video.js");
const manifest = JSON.parse(readFileSync(new URL("../api/kino-plugin.json", import.meta.url), "utf8"));
const door = parseProvides(manifest.provides)[0];

async function check(call, arg) {
  assert.ok(validateInput(door.calls[call].input, door.types, arg).ok, "input");
  const out = await d["proto_imdb_" + call](arg);
  const v = validateOutput(door.calls[call].output, door.types, out);
  assert.ok(v.ok, v.message); // types and <= 64 KB
  return out;
}

// Wraps kino.fetch to count calls and collect timeouts.
async function spy(fn) {
  const real = globalThis.kino;
  const seen = { fetches: 0, timeouts: [] };
  globalThis.kino = { ...real, fetch: (u, init) => { seen.fetches++; seen.timeouts.push(init.timeoutMs); return real.fetch(u, init); } };
  try { await fn(); } finally { globalThis.kino = real; }
  return seen;
}

test("title de Matrix", async () => {
  const t = await check("title", { id: "tt0133093" });
  assert.ok(t);
  assert.equal(t.kind, "movie");
  assert.equal(t.year, 1999);
  assert.ok(t.rating > 0);
  assert.ok(t.poster.startsWith("https://"));
  assert.ok(t.directors.length > 0);
  assert.ok(t.trailerId.startsWith("vi"));
});

test("title de una serie", async () => {
  assert.equal((await check("title", { id: "tt0903747" })).kind, "series");
});

test("title desconocido es null", async () => {
  assert.equal(await check("title", { id: "tt99999999" }), null);
  assert.deepEqual(await check("cast", { id: "tt99999999" }), []);
});

test("id inválido lanza", async () => {
  const notFound = { code: "not_found" };
  await assert.rejects(d.proto_imdb_title({ id: "603" }), notFound);
  await assert.rejects(d.proto_imdb_title({ id: "nm0000206" }), notFound);
});

test("cast de Matrix", async () => {
  const c = await check("cast", { id: "tt0133093" });
  assert.equal(c[0].name, "Keanu Reeves");
  assert.ok(c[0].id.startsWith("nm"));
  assert.ok(c.length >= 1 && c.length <= 20);
  assert.ok(c.some((p) => p.character));
});

test("search matrix 1999", async () => {
  const r = await check("search", { q: "matrix", year: 1999 });
  assert.ok(r.length > 0 && r.length <= 20);
  assert.ok(r.every((t) => t.year === 1999 && /^tt\d+$/.test(t.id)));
  assert.equal(r[0].id, "tt0133093");
});

test("search solo películas y series", async () => {
  const r = await check("search", { q: "pulp fiction" });
  assert.ok(r.length > 0 && r.every((t) => t.kind === "movie" || t.kind === "series"));
  assert.ok(!r.some((t) => ["tt0332732", "tt5424792"].includes(t.id))); // "video" entries in the tape
});

test("search en blanco", async () => {
  let out;
  const s = await spy(async () => { out = await check("search", { q: "  " }); });
  assert.deepEqual(out, []);
  assert.equal(s.fetches, 0);
});

test("trailer de Matrix", async () => {
  const t = await check("trailer", { id: "tt0133093" });
  assert.equal(t.ref, "video:" + t.videoId);
  assert.equal(t.origin, "kinotvapp/kino-plugin-imdb");
  assert.ok(t.url.startsWith("https://"));
  assert.ok(t.mime === "video/mp4" || /mpegurl/i.test(t.mime), t.mime);
  // Expected values come from the recorded VideoPlaybackQuery answer, not from the door's own output.
  const tape = JSON.parse(readFileSync(new URL("./fixtures/door.json", import.meta.url), "utf8")).find((e) => e.key.includes("VideoPlaybackQuery") && e.body);
  const video = JSON.parse(Buffer.from(tape.body, "base64").toString("utf8")).data.video;
  const picked = pickStream(video.playbackURLs);
  assert.deepEqual({ url: t.url, mime: t.mime }, picked);
  assert.deepEqual(t.sources, allSources(video.playbackURLs));
  assert.deepEqual(t.sources.map((x) => x.mime), ["video/mp4", "application/x-mpegURL"]); // 480p, then HLS (SD has no height: excluded)
  assert.equal(t.subtitles, undefined); // this video has no timedTextTracks
});

test("trailer: sources en orden, url/mime = pickStream y subtitles del video", async () => {
  const real = globalThis.kino;
  const mp4 = (h) => ({ url: `https://v/${h}.mp4?Expires=2000`, videoMimeType: "MP4", videoDefinition: `DEF_${h}p` });
  const playbackURLs = [mp4(480), { url: "https://v/a.m3u8", videoMimeType: "M3U8", videoDefinition: "DEF_AUTO" }, mp4(1080), mp4(720)];
  const timedTextTracks = [{ url: "https://v/es.vtt", language: "es" }, { url: "https://v/en.srt", language: "en" }, { url: "https://v/fr.xyz", language: "fr" }];
  globalThis.kino = { ...real, fetch: (u, init) => JSON.stringify(init?.body).includes("VideoPlaybackQuery")
    ? Promise.resolve({ ok: true, status: 200, json: () => ({ data: { video: { playbackURLs, timedTextTracks } } }) })
    : real.fetch(u, init) };
  try {
    const t = await d.proto_imdb_trailer({ id: "tt0133093" });
    assert.deepEqual({ url: t.url, mime: t.mime }, pickStream(playbackURLs));
    assert.deepEqual(t.sources, [
      { url: "https://v/1080.mp4?Expires=2000", mime: "video/mp4", height: 1080 },
      { url: "https://v/720.mp4?Expires=2000", mime: "video/mp4", height: 720 },
      { url: "https://v/480.mp4?Expires=2000", mime: "video/mp4", height: 480 },
      { url: "https://v/a.m3u8", mime: "application/x-mpegURL" },
    ]);
    assert.deepEqual(t.sources, allSources(playbackURLs));
    assert.deepEqual(t.subtitles, [{ lang: "es", url: "https://v/es.vtt", format: "vtt" }, { lang: "en", url: "https://v/en.srt", format: "srt" }]);
  } finally { globalThis.kino = real; }
});

test("tráiler sin reproducción: descriptor sin url", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, fetch: (u, init) => (JSON.stringify(init?.body).includes("VideoPlaybackQuery") ? Promise.reject(new Error("boom")) : real.fetch(u, init)) };
  try {
    const t = await d.proto_imdb_trailer({ id: "tt0133093" });
    assert.ok(t.videoId && t.ref && t.name);
    assert.equal(t.url, undefined);
  } finally { globalThis.kino = real; }
});

test("sin tráiler es null", async () => {
  assert.equal(await check("trailer", { id: "tt0000001" }), null);
  assert.equal(await check("trailer", { id: "tt99999999" }), null);
});

test("images de título y persona", async () => {
  for (const id of ["tt0133093", "nm0000206"]) {
    const r = await check("images", { id });
    assert.ok(r.images.length > 0);
    assert.ok(r.images.every((i) => i.url.startsWith("https://")));
  }
});

test("images sin imágenes es lista vacía", async () => {
  assert.deepEqual(await check("images", { id: "tt99999999" }), { images: [] });
});

test("images pagina", async () => {
  const p1 = await check("images", { id: "tt0133093" });
  assert.ok(p1.next);
  const p2 = await check("images", { id: "tt0133093", after: p1.next });
  assert.notEqual(p2.images[0].url, p1.images[0].url);
});

test("person Keanu", async () => {
  const p = await check("person", { id: "nm0000206" });
  assert.equal(p.name, "Keanu Reeves");
  assert.ok(p.birthDate.startsWith("1964"));
  assert.ok(p.knownFor.length >= 1 && p.knownFor.length <= 8);
  assert.ok(p.knownFor.every((t) => /^tt\d+$/.test(t.id)));
  assert.ok(p.bio.length <= 1500);
});

test("person inválido lanza", async () => {
  await assert.rejects(d.proto_imdb_person({ id: "tt0133093" }), { code: "not_found" });
  assert.equal(await check("person", { id: "nm99999999" }), null);
});

test("timeouts <= 4500", async () => {
  // Fresh ids (not fetched earlier in this file) so every call really hits the network.
  const calls = {
    title: () => d.proto_imdb_title({ id: "tt0110912" }),
    search: () => d.proto_imdb_search({ q: "pulp fiction", year: 1994 }),
    trailer: () => d.proto_imdb_trailer({ id: "tt0068646" }),
    images: () => d.proto_imdb_images({ id: "tt0108052" }),
    person: () => d.proto_imdb_person({ id: "nm0000093" }),
  };
  for (const [name, fn] of Object.entries(calls)) {
    const s = await spy(fn);
    assert.ok(s.fetches > 0 && s.timeouts.every((t) => t <= 4500), `${name}: ${s.timeouts}`);
  }
});

test("watch de Matrix", async () => {
  const w = await check("watch", { id: "tt0133093" });
  assert.ok(w.length > 0 && w.every((o) => o.provider && o.category));
});

test("watch con país inválido o id inválido lanza", async () => {
  await assert.rejects(d.proto_imdb_watch({ id: "tt0133093", country: "XX" }), { code: "not_found" });
  await assert.rejects(d.proto_imdb_watch({ id: "603" }), { code: "not_found" });
});

test("fullCast de Matrix pagina", async () => {
  const p1 = await check("fullCast", { id: "tt0133093" });
  assert.equal(p1.people.length, 50);
  assert.ok(p1.next);
  const p2 = await check("fullCast", { id: "tt0133093", after: p1.next });
  assert.ok(p2.people.length > 0);
});

test("fullCast inválido lanza; desconocido es vacío", async () => {
  await assert.rejects(d.proto_imdb_fullCast({ id: "nm0000206" }), { code: "not_found" });
  assert.deepEqual(await check("fullCast", { id: "tt99999999" }), { people: [] });
});

test("fromTmdb usa kino.meta y cachea el tt", async () => {
  const real = globalThis.kino;
  let n = 0;
  globalThis.kino = { ...real, meta: async () => { n++; return { ids: { imdb: "tt0133093", tmdb: 603 } }; } };
  try {
    assert.deepEqual(await check("fromTmdb", { tmdb: 603, kind: "movie" }), { id: "tt0133093" });
    assert.deepEqual(await check("fromTmdb", { tmdb: 603, kind: "movie" }), { id: "tt0133093" });
    assert.equal(n, 1);
  } finally { globalThis.kino = real; }
});

test("fromTmdb desconocido es null y kind inválido lanza", async () => {
  const real = globalThis.kino;
  globalThis.kino = { ...real, meta: async () => null };
  try { assert.equal(await check("fromTmdb", { tmdb: 999001, kind: "movie" }), null); } finally { globalThis.kino = real; }
  globalThis.kino = { ...real, meta: undefined };
  try { assert.equal(await check("fromTmdb", { tmdb: 999002, kind: "series" }), null); } finally { globalThis.kino = real; }
  await assert.rejects(d.proto_imdb_fromTmdb({ tmdb: 603, kind: "anime" }), { code: "not_found" });
});
