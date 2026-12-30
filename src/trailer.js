// Kino's trailer export. Kino asks it with the ref of one of KIMDb's own titles, or with { type, ids } about a title another
// plugin listed (the manifest's trailerByIds). The answer is the one of API KIMDb's door: every size, and the subtitles.
import { proto_imdb_trailer } from "./door.js";

export async function trailer(title) {
  const id = typeof title === "string" ? (/^title:(tt\d+)(?::|$)/.exec(title) || [])[1] : title?.ids?.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  const t = await proto_imdb_trailer({ id });
  const sources = t?.sources || (t?.url && [{ url: t.url, mime: t.mime }]); // an MP4 of unknown height is no size, but it plays
  if (!sources) return null;
  return { sources, subtitles: t.subtitles, thumbnail: t.thumbnail, expiresInSeconds: t.expiresInSeconds, title: t.name, from: "IMDb" };
}
