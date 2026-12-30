// What API KIMDb exports: the door for other plugins and, for Kino, KIMDb's own `meta` and `trailer`.
export {
  proto_imdb_search, proto_imdb_title, proto_imdb_cast, proto_imdb_trailer, proto_imdb_images,
  proto_imdb_person, proto_imdb_watch, proto_imdb_fullCast, proto_imdb_fromTmdb,
} from "./door.js";
import { meta as kimdbMeta } from "./meta.js";
import { trailer as kimdbTrailer } from "./trailer.js";

// With KIMDb on, it already gives Kino these same answers under its own name, so API KIMDb leaves them to it.
// Kino says `no_setup` of a plugin that is on and has no setup step. Below apiVersion 30 there is no way to know: it answers.
async function kimdbIsOn() {
  try { await kino.plugins.setupStatus("kinotvapp/kino-plugin-imdb"); } catch (e) { return !!e && e.code === "no_setup"; }
  return true;
}

export const meta = async (query) => ((await kimdbIsOn()) ? null : kimdbMeta(query));
export const trailer = async (title) => ((await kimdbIsOn()) ? null : kimdbTrailer(title));
