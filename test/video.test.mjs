import { test } from "node:test";
import assert from "node:assert/strict";
import { setupKino } from "./helpers.mjs";

await setupKino({ fixture: "video" });
const { resolve, pickStream, expiresIn, trailerRef } = await import("../src/video.js");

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

test("expiresIn resta 60 s al Expires", () => {
  assert.equal(expiresIn("https://x/a.mp4?Expires=2000&Signature=z", 1_000_000), 940);
  assert.equal(expiresIn("https://x/a.mp4"), undefined);
});

test("trailerRef", () => assert.equal(trailerRef("vi1"), "video:vi1"));

test("resolve video:vi2555431705", async () => {
  const s = await resolve("video:vi2555431705");
  assert.ok(s.url.startsWith("https://imdb-video.media-imdb.com/"));
  assert.ok(s.expiresInSeconds > 0);
  assert.equal(s.mime, "video/mp4");
  assert.ok(s.durationMs > 0);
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
