export { home, browse, categories, widget, episodes } from "./catalog.js";
import * as anyTitle from "./meta.js";
export { resolve } from "./video.js";
export { screen, screenEvent } from "./screen/index.js";
import { trailer as anyTrailer } from "./trailer.js"; // last: it reaches screen/media.js through the door, and the screen's modules load in their own order

// API KIMDb tells Kino the same about other plugins' titles, and the owner wants it to go first: with it on, KIMDb says nothing of them.
// Kino answers `no_setup` of a plugin that is on and has no setup step. Only from Kino 1.2.0 (apiVersion 44), which updates API KIMDb on
// its first start: on an older one it may still be the 1.2.0, which tells Kino nothing, and nobody would answer.
async function apiKimdbIsOn() {
  if (!(kino.apiVersion >= 44)) return false;
  try { await kino.plugins.setupStatus("kinotvapp/kino-plugin-imdb-api"); } catch (e) { return !!e && e.code === "no_setup"; }
  return true;
}

export const meta = async (query) => ((await apiKimdbIsOn()) ? null : anyTitle.meta(query));
export const metaMany = async (query) => ((await apiKimdbIsOn()) ? query.titles.map(() => null) : anyTitle.metaMany(query));
// A string is the ref of one of KIMDb's own titles.
export const trailer = async (title) => (typeof title !== "string" && (await apiKimdbIsOn()) ? null : anyTrailer(title));
