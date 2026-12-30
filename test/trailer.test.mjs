import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setupKino } from "./helpers.mjs";

const real = await setupKino({ fixture: "door" });
const { trailer } = await import("../src/plugin.js");
const api = await import("../api/plugin.js");
const bundle = await import("../plugin.js");
const manifest = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8"));

const V = "https://imdb-video.media-imdb.com/vi1/";
const mp4 = (h) => ({ url: `${V}${h}.mp4?Expires=2000`, videoMimeType: "MP4", videoDefinition: `DEF_${h}p` });
const HLS = { url: `${V}master.m3u8?Expires=2000`, videoMimeType: "M3U8", videoDefinition: "DEF_AUTO" };
const TITLE = {
  id: "tt1", titleText: { text: "Duna" },
  latestTrailer: { id: "vi1", name: { value: "Tráiler oficial" }, thumbnail: { url: "https://m.media-amazon.com/images/M/x._V1_.jpg" } },
};
const VIDEO = {
  playbackURLs: [mp4(480), HLS, mp4(1080), mp4(720)],
  timedTextTracks: [{ url: `${V}es.vtt`, language: "es" }, { url: `${V}en.srt`, language: "en" }],
};
const ANSWER = {
  sources: [
    { url: `${V}1080.mp4?Expires=2000`, mime: "video/mp4", height: 1080 },
    { url: `${V}720.mp4?Expires=2000`, mime: "video/mp4", height: 720 },
    { url: `${V}480.mp4?Expires=2000`, mime: "video/mp4", height: 480 },
    { url: HLS.url, mime: "application/x-mpegURL" },
  ],
  subtitles: [{ lang: "es", url: `${V}es.vtt`, format: "vtt" }, { lang: "en", url: `${V}en.srt`, format: "srt" }],
  thumbnail: "https://m.media-amazon.com/images/M/x._V1_QL75_UX480_.jpg",
  expiresInSeconds: 940,
  title: "Tráiler oficial",
  from: "IMDb", // Kino says «Tráiler en IMDb»
};
const byImdb = (id, type = "movie") => ({ type, ids: { imdb: id } });

// A made-up IMDb until the test ends: [title] answers the title query and [video] the playback one; [down] fails them all.
// Returns the requests made. The title answer is cached by id, so each test takes ids of its own.
function fakeImdb(t, { title = TITLE, video = VIDEO, down = false } = {}) {
  const asked = [];
  t.after(() => { globalThis.kino = real; });
  t.mock.method(Date, "now", () => 1_000_000); // Expires=2000 is 1000 s ahead
  globalThis.kino = { ...real, fetch: async (_, init) => {
    const playback = init.body.json.query.includes("VideoPlaybackQuery");
    asked.push(playback ? "video" : "title");
    if (down) throw new Error("offline");
    return { ok: true, status: 200, json: () => ({ data: playback ? { video } : { title } }) };
  } };
  return asked;
}

test("un título de otro plugin, por su id de IMDb: los tamaños y subtítulos que da API KIMDb", async (t) => {
  fakeImdb(t);
  assert.deepEqual(await trailer(byImdb("tt1000001")), ANSWER);
  const door = await api.proto_imdb_trailer({ id: "tt1000001" });
  assert.deepEqual({ sources: door.sources, subtitles: door.subtitles }, { sources: ANSWER.sources, subtitles: ANSWER.subtitles });
});

test("un título propio, por su ref o la de una de sus temporadas", async (t) => {
  fakeImdb(t);
  assert.deepEqual(await trailer("title:tt1000002"), ANSWER);
  assert.deepEqual(await trailer("title:tt1000002:s2"), ANSWER);
});

test("sin subtítulos ni tamaño conocido queda el único video", async (t) => {
  fakeImdb(t, { video: { playbackURLs: [{ url: `${V}sd.mp4`, videoMimeType: "MP4", videoDefinition: "DEF_SD" }] } });
  const out = await trailer(byImdb("tt1000003", "series"));
  assert.deepEqual(out.sources, [{ url: `${V}sd.mp4`, mime: "video/mp4" }]);
  assert.equal(out.subtitles, undefined);
});

test("null si IMDb no conoce el título, no tiene tráiler o no lo reproduce", async (t) => {
  fakeImdb(t, { title: null });
  assert.equal(await trailer(byImdb("tt1000004")), null);
  fakeImdb(t, { title: { ...TITLE, latestTrailer: null } });
  assert.equal(await trailer(byImdb("tt1000005")), null);
  fakeImdb(t, { video: null });
  assert.equal(await trailer(byImdb("tt1000006")), null);
});

test("null sin pedir nada si no hay id de IMDb", async (t) => {
  const asked = fakeImdb(t);
  for (const ask of [{ type: "movie", ids: {} }, { type: "movie", ids: { tmdb: 603 } }, byImdb("603"), "video:vi1", "episode:tt1480055", "", null, undefined]) {
    assert.equal(await trailer(ask), null, JSON.stringify(ask));
  }
  assert.deepEqual(asked, []);
});

test("un fallo de IMDb es un fallo, no «no hay»", async (t) => {
  fakeImdb(t, { down: true });
  await assert.rejects(trailer(byImdb("tt1000007")), { code: "unavailable" });
});

test("el manifiesto lo declara sin subir apiVersion, y lo que IMDb responde sale de sus hosts", async () => {
  assert.equal(manifest.apiVersion, 39);
  assert.deepEqual(manifest.enhancements, { 40: { capabilities: ["trailer"] } });
  assert.deepEqual(manifest.trailerByIds, ["imdb"]);
  const out = await bundle.trailer(byImdb("tt0133093")); // recorded
  assert.ok(out.sources.length > 1);
  for (const url of [...out.sources.map((s) => s.url), out.thumbnail]) assert.ok(manifest.hosts.includes(new URL(url).host), url);
});
