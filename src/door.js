// Door "imdb": other plugins read KIMDb's data. Any throw reaches the consumer as provider_failed.
import { gql, op, cached, suggest } from "./net.js";
import { imageUrl, edges, titleItem } from "./parse.js";
import { resolve, trailerRef } from "./video.js";
import { pageImages } from "./screen/media.js";
import { watchOptions } from "./watch.js";
import { fullCastPage } from "./credits.js";

const HALF_DAY = 12 * 3600 * 1000;
const TIMEOUT = 4500; // the door has 10 s in total

const TITLE = `query KinoDoorTitle($id: ID!) { title(id: $id) {
  id titleText { text } originalTitleText { text } releaseYear { year }
  titleType { id canHaveEpisodes } primaryImage { url } plot { plotText { plainText } }
  runtime { seconds } titleGenres { genres(limit: 5) { genre { text } } }
  ratingsSummary { aggregateRating } metacritic { metascore { score } }
  latestTrailer { id name { value } thumbnail { url } }
  cast: principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { id nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
  groups: principalCreditsV2 { credits(limit: 3) { name { id nameText { text } } } }
} }`;

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)));
const isSeries = (typeId, canHaveEpisodes) => !!canHaveEpisodes || typeId === "tvSeries" || typeId === "tvMiniSeries";

export function assertId(id, re) {
  if (typeof id !== "string" || !re.test(id)) throw kino.error("not_found", `bad id ${id}`, { userMessage: "Ese identificador de IMDb no es válido." });
}

// Compact projection { title, cast, trailer } (null when IMDb does not know the id), NOT the raw node (~7 KB):
// the 256 KB store of a plugin without storageLarge must hold many entries. Title, cast and trailer share it.
export async function titleData(id) {
  assertId(id, /^tt\d+$/);
  return cached(`imdb.door.title2.${id}`, HALF_DAY, async () => {
    const data = await gql(TITLE, { id }, { timeoutMs: TIMEOUT });
    const n = data && data.title;
    if (!n) return null;
    const t = n.latestTrailer;
    return {
      title: buildTitle(n),
      cast: buildCast(n),
      trailer: t && t.id ? clean({ id: t.id, name: t.name?.value, thumbnail: t.thumbnail?.url && imageUrl(t.thumbnail.url, 480) }) : null,
    };
  });
}

function buildTitle(n) {
  const title = n.titleText && n.titleText.text;
  if (!n.id || !title) return null;
  const secs = n.runtime && n.runtime.seconds;
  const castIds = new Set(((n.cast && n.cast[0] && n.cast[0].credits) || []).map((c) => c.name && c.name.id));
  // Groups come localized; the first one that is not the cast is direction (or creators for series).
  const crew = (n.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name?.id)) || [];
  const img = n.primaryImage && n.primaryImage.url;
  return clean({
    id: n.id,
    title,
    kind: isSeries(n.titleType && n.titleType.id, n.titleType && n.titleType.canHaveEpisodes) ? "series" : "movie",
    year: n.releaseYear && n.releaseYear.year,
    overview: n.plot && n.plot.plotText && n.plot.plotText.plainText,
    poster: imageUrl(img, 600),
    backdrop: imageUrl(img, 1280),
    genres: ((n.titleGenres && n.titleGenres.genres) || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : undefined,
    rating: n.ratingsSummary && n.ratingsSummary.aggregateRating,
    metascore: n.metacritic && n.metacritic.metascore && n.metacritic.metascore.score,
    directors: crew.map((c) => c.name.nameText && c.name.nameText.text).filter(Boolean),
    trailerId: n.latestTrailer && n.latestTrailer.id,
  });
}

export async function proto_imdb_title({ id }) {
  return (await titleData(id))?.title || null;
}

function buildCast(n) {
  const credits = (n.cast && n.cast[0] && n.cast[0].credits) || [];
  return credits.slice(0, 20).map((c) => {
    const name = c.name && c.name.nameText && c.name.nameText.text;
    if (!name || !c.name.id) return null;
    const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
    return clean({ id: c.name.id, name, image: imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200), character });
  }).filter(Boolean);
}

export async function proto_imdb_cast({ id }) {
  return (await titleData(id))?.cast || [];
}

// Only movies and series: games, episodes, podcasts, music videos and "video" are dropped. Shorts and TV movies/specials count as "movie".
const SEARCH_KIND = { movie: "movie", tvMovie: "movie", tvSpecial: "movie", short: "movie", tvShort: "movie", tvSeries: "series", tvMiniSeries: "series" };

export async function proto_imdb_search({ q, year }) {
  if (!String(q || "").trim()) return [];
  const list = await suggest(q, { timeoutMs: TIMEOUT });
  return list
    .filter((s) => /^tt\d+$/.test(s.id || "") && s.title && SEARCH_KIND[s.kind] && (year == null || s.year === year))
    .slice(0, 20)
    .map((s) => clean({
      id: s.id, title: s.title, year: s.year,
      kind: SEARCH_KIND[s.kind],
      poster: imageUrl(s.image, 300),
    }));
}

export async function proto_imdb_trailer({ id }) {
  const t = (await titleData(id))?.trailer;
  if (!t) return null;
  let stream = {};
  try {
    stream = await resolve(trailerRef(t.id), { timeoutMs: TIMEOUT });
  } catch (e) {
    kino.log("imdb trailer playback failed", String(e && e.message)); // still describe the trailer, without url
  }
  return clean({
    videoId: t.id, ref: trailerRef(t.id), origin: "kinotvapp/kino-plugin-imdb",
    name: t.name, thumbnail: t.thumbnail,
    url: stream.url, mime: stream.mime, expiresInSeconds: stream.expiresInSeconds,
    sources: stream.sources, subtitles: stream.subtitles,
  });
}

export async function proto_imdb_images({ id, after }) {
  assertId(id, /^(tt|nm)\d+$/);
  const r = await pageImages({ kind: id.startsWith("nm") ? "name" : "title", id }, after, { timeoutMs: TIMEOUT });
  return { images: r.images.map((i) => clean({ url: i.u, caption: i.c })), ...(r.after ? { next: r.after } : {}) };
}

export async function proto_imdb_person({ id }) {
  assertId(id, /^nm\d+$/);
  // Cached as the finished PersonDetail (~2 KB); the raw node is ~30 KB.
  return cached(`imdb.door.person2.${id}`, HALF_DAY, async () => {
    const d = await op("NameOverviewQuery", { nConst: id, limit: 1, professionsLimit: 5, knownForLimit: 8, isRedux: true }, { timeoutMs: TIMEOUT });
    const n = d?.name;
    const name = n && n.nameText && n.nameText.text;
    if (!n || !n.id || !name) return null;
    const knownFor = edges(n.knownFor).map((e) => titleItem(e.title)).filter(Boolean).slice(0, 8).map(({ ref, ids, ...t }) => t);
    return clean({
      id: n.id, name,
      image: imageUrl(n.primaryImage && n.primaryImage.url, 600),
      professions: (n.professions || []).map((p) => p && p.profession && p.profession.text).filter(Boolean),
      bio: (n.bio && n.bio.text && n.bio.text.plainText || "").slice(0, 1500),
      birthDate: n.birthDate && n.birthDate.date,
      birthPlace: n.birthLocation && n.birthLocation.text,
      deathDate: n.deathDate && n.deathDate.date,
      knownFor,
    });
  });
}

const COUNTRIES = ["US", "CA", "GB", "ES", "MX"];
const DAY30 = 30 * 24 * 3600 * 1000;

export async function proto_imdb_watch({ id, country }) {
  assertId(id, /^tt\d+$/);
  if (country != null && !COUNTRIES.includes(country)) throw kino.error("not_found", `bad country ${country}`, { userMessage: "Ese país no está disponible." });
  return watchOptions(id, { country, timeoutMs: TIMEOUT });
}

export async function proto_imdb_fullCast({ id, after }) {
  assertId(id, /^tt\d+$/);
  return (await fullCastPage(id, after, { timeoutMs: TIMEOUT })) || { people: [] };
}

// A throw from kino.meta is a real failure and propagates; only "unknown" is null.
export async function proto_imdb_fromTmdb({ tmdb, kind }) {
  if (kind !== "movie" && kind !== "series") throw kino.error("not_found", `bad kind ${kind}`, { userMessage: "Tipo no válido." });
  if (typeof kino.meta !== "function") return null;
  const tt = await cached(`imdb.door.tmdb.${kind}.${tmdb}`, DAY30, async () => {
    const m = await kino.meta({ type: kind, ids: { tmdb } });
    return m?.ids?.imdb || undefined; // undefined: not cached, so a later Kino may know it
  });
  return tt ? { id: tt } : null;
}
