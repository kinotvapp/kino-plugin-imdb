// What Kino is told about any plugin's title, by its IMDb id: `meta` for a title's page, `metaMany` for a row of the Home.
import { gql, cached, dataLang, stored, store } from "./net.js";
import { imageUrl, edges } from "./parse.js";

const FIELDS = `id titleText { text } releaseYear { year }
  primaryImage { url width } plot { language { id } plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  posters: images(first: $posters, filter: { types: ["poster"] }) { edges { node { url width languages { id } } } }
  stills: images(first: $stills, filter: { types: ["still_frame"] }) { edges { node { url width height } } }`;

const ONE = `query KinoMeta($id: ID!, $posters: Int!, $stills: Int!) { title(id: $id) { ${FIELDS}
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;
const MANY = `query KinoMetaMany($ids: [ID!]!, $posters: Int!, $stills: Int!) { titles(ids: $ids) { ${FIELDS} } }`;

const HALF_DAY = 12 * 3600 * 1000;
const MAX_TITLES = 25;
const MIN_POSTER = 500; // px wide: some of Mexico's posters are smaller, and Kino has TMDB's

const imdbId = (query) => (/^tt\d+$/.test(query?.ids?.imdb || "") ? query.ids.imdb : null);

// Latin American Spanish: from Mexico IMDb gives its titles and posters, from the US the English ones. A country chosen in KIMDb's
// settings rules, but "US" is the one they come with, so it is read as not chosen.
function localeOf(lang) {
  const english = dataLang(lang) === "en";
  const chosen = kino.config.get("country");
  const country = chosen && chosen !== "US" ? chosen : english ? "US" : "MX";
  return { country, language: english ? "en-US" : country === "ES" ? "es-ES" : "es-MX" };
}

// The main poster, else another one in that language; none when they are all small.
function posterOf(t, lang) {
  const others = edges(t.posters).filter((p) => (p.languages || []).some((l) => l.id === lang));
  return [t.primaryImage, ...others].find((p) => p && p.width >= MIN_POSTER)?.url;
}

// IMDb has no backdrops: an official still, wide and horizontal, is the nearest thing; better one close to 16:9.
function backdropOf(t) {
  const ratio = (s) => s.width / s.height;
  const wide = edges(t.stills).filter((s) => s.width >= 1280 && ratio(s) >= 1.5 && ratio(s) <= 2.4);
  return (wide.find((s) => Math.abs(ratio(s) - 16 / 9) <= 0.1) || wide[0])?.url;
}

const castOf = (t) => (t.principalCreditsV2?.[0]?.credits || []).slice(0, 20).map((c) => {
  const name = c.name && c.name.nameText && c.name.nameText.text;
  if (!name) return null;
  const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
  const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
  return { name, ...(character && { character }), ...(photo && { photo }) };
}).filter(Boolean);

// null for a title IMDb does not know (it answers its id and nothing else).
function build(t, { language }, widths) {
  if (!t?.titleText?.text) return null;
  const lang = language.slice(0, 2);
  const ratings = [];
  const imdb = t.ratingsSummary && t.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t.metacritic && t.metacritic.metascore && t.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const secs = t.runtime && t.runtime.seconds;
  const out = {
    title: t.titleText.text,
    // With none in that language IMDb gives the English one: Kino's next source may have it.
    overview: t.plot?.language?.id?.slice(0, 2) === lang ? t.plot.plotText?.plainText : undefined,
    poster: imageUrl(posterOf(t, lang), widths.poster),
    backdrop: imageUrl(backdropOf(t), widths.backdrop),
    year: t.releaseYear && t.releaseYear.year != null ? String(t.releaseYear.year) : undefined,
    genres: ((t.titleGenres && t.titleGenres.genres) || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : undefined,
    ratings,
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
}

export async function meta(query) {
  const id = imdbId(query);
  if (!id) return null;
  const locale = localeOf(query.lang);
  return cached(`imdb.meta3.${locale.language}.${id}`, HALF_DAY, async () => {
    const { title } = await gql(ONE, { id, posters: 50, stills: 25 }, { timeoutMs: 5000, ...locale });
    const out = build(title, locale, { poster: 600, backdrop: 1280 });
    return out && { ...out, cast: castOf(title) };
  }, locale.country);
}

// One entry per title asked, in its place: as `meta` without the cast, or null. One request for all the ones not kept. The pictures carry
// the mark {width}, which Kino (1.2.0, the first that asks this) replaces with the pixels it needs.
export async function metaMany({ titles, lang } = {}) {
  const locale = localeOf(lang);
  const ids = (titles || []).map((t, i) => (i < MAX_TITLES ? imdbId(t) : null));
  const key = (id) => `imdb.many2.${locale.language}.${locale.country}.${id}`;
  const known = new Map();
  for (const id of ids) if (id && !known.has(id)) known.set(id, stored(key(id)));
  const missing = [...known.keys()].filter((id) => known.get(id) === undefined);
  if (missing.length) {
    const found = await gql(MANY, { ids: missing, posters: 10, stills: 6 }, { timeoutMs: 8000, ...locale });
    const byId = new Map((found.titles || []).map((t) => [t?.id, t]));
    for (const id of missing) {
      known.set(id, build(byId.get(id), locale, { poster: "{width}", backdrop: "{width}" }));
      if (byId.has(id)) store(key(id), known.get(id), HALF_DAY); // left out of the answer is a failure, not a title IMDb lacks
    }
  }
  return ids.map((id) => (id ? known.get(id) : null));
}
