import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "video" });
const { resolve, pickStream, allSources, expiresIn, trailerRef } = await import("../src/video.js");

const mp4 = (h) => ({ url: `https://x/${h}.mp4`, mimeType: "video/mp4", videoDefinition: `DEF_${h}p` });
const hls = { url: "https://x/a.m3u8", mimeType: "application/x-mpegURL", videoDefinition: "DEF_AUTO" };

test("pickStream elige el MP4 de mayor definición", () => {
  assert.deepEqual(pickStream([mp4(270), hls, mp4(1080), mp4(480), mp4(720)]), { url: "https://x/1080.mp4", mime: "video/mp4" });
});

test("pickStream usa el HLS si no hay MP4", () => {
  assert.deepEqual(pickStream([hls]), { url: hls.url, mime: "application/x-mpegURL" });
});

test("pickStream entiende la forma real de IMDb (videoMimeType MP4/M3U8)", () => {
  const r = pickStream([{ url: "u1", videoMimeType: "M3U8", videoDefinition: "DEF_AUTO" }, { url: "u2", videoMimeType: "MP4", videoDefinition: "DEF_720p" }]);
  assert.deepEqual(r, { url: "u2", mime: "video/mp4" });
});

test("allSources: MP4 de mayor a menor y luego el HLS", () => {
  assert.deepEqual(allSources([mp4(480), hls, mp4(1080), mp4(720)]), [
    { url: "https://x/1080.mp4", mime: "video/mp4", height: 1080 },
    { url: "https://x/720.mp4", mime: "video/mp4", height: 720 },
    { url: "https://x/480.mp4", mime: "video/mp4", height: 480 },
    { url: hls.url, mime: "application/x-mpegURL" },
  ]);
});

test("allSources: máximo 8", () => {
  assert.equal(allSources([...Array.from({ length: 10 }, (_, i) => mp4(100 + i)), hls]).length, 8);
});

test("expiresIn resta 60 s al Expires", () => {
  assert.equal(expiresIn("https://x/a.mp4?Expires=2000&Signature=z", 1_000_000), 940);
  assert.equal(expiresIn("https://x/a.mp4"), undefined);
});

test("trailerRef", () => assert.equal(trailerRef("vi1"), "video:vi1"));

test("resolve video:vi2555431705", async (t) => {
  t.mock.method(Date, "now", () => 1_797_350_000_000); // fixture URL has Expires=1797437513
  const s = await resolve("video:vi2555431705");
  assert.ok(s.url.startsWith("https://imdb-video.media-imdb.com/"));
  assert.equal(s.expiresInSeconds, 1797437513 - 1_797_350_000 - 60);
  assert.equal(s.mime, "video/mp4");
  assert.equal(s.durationMs, 150000);
});

for (const ref of ["title:tt0133093", "episode:tt1480055"]) {
  test(`resolve ${ref} -> not_found`, async () => {
    await assert.rejects(resolve(ref), (e) => {
      assert.equal(e.code, "not_found");
      assert.equal(e.userMessage, "IMDb no tiene la película: solo información y tráileres.");
      return true;
    });
  });
}

test("resolve ignora un segundo argumento que no sea { timeoutMs }", async () => {
  for (const ctx of [null, { retry: { reason: "conflict", attempt: 1 } }]) {
    assert.ok((await resolve("video:vi2555431705", ctx)).url);
  }
});

test("resolve incluye subtítulos vtt/srt y descarta extensiones desconocidas", async (t) => {
  const real = globalThis.kino;
  const data = { video: {
    playbackURLs: [{ url: "https://imdb-video.media-imdb.com/a.mp4?Expires=2000", videoMimeType: "MP4", videoDefinition: "DEF_720p" }],
    runtime: { value: 90 },
    timedTextTracks: [
      { url: "https://imdb-video.media-imdb.com/es.vtt?x=1", language: "es" },
      { url: "https://imdb-video.media-imdb.com/en.srt", language: "en" },
      { url: "https://imdb-video.media-imdb.com/fr.xyz", language: "fr" },
    ],
  } };
  globalThis.kino = { ...real, fetch: async () => ({ ok: true, status: 200, json: () => ({ data }) }) };
  t.after(() => { globalThis.kino = real; });
  const s = await resolve("video:vi1");
  assert.deepEqual(s.subtitles, [
    { lang: "es", url: "https://imdb-video.media-imdb.com/es.vtt?x=1", format: "vtt" },
    { lang: "en", url: "https://imdb-video.media-imdb.com/en.srt", format: "srt" },
  ]);
  assert.equal(s.durationMs, 90000);
});
