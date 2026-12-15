import { gql, cached } from "./net.js";
import { imageUrl, edges } from "./parse.js";

const QUERY = `query KinoMeta($id: ID!) { title(id: $id) {
  titleText { text } releaseYear { year }
  primaryImage { url } plot { plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;

const HALF_DAY = 12 * 3600 * 1000;

const build = (t) => {
  const ratings = [];
  const imdb = t.ratingsSummary && t.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t.metacritic && t.metacritic.metascore && t.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const cast = ((t.principalCreditsV2 && t.principalCreditsV2[0] && t.principalCreditsV2[0].credits) || []).slice(0, 20)
    .map((c) => {
      const name = c.name && c.name.nameText && c.name.nameText.text;
      if (!name) return null;
      const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
      const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
      return { name, ...(character && { character }), ...(photo && { photo }) };
    }).filter(Boolean);
  const secs = t.runtime && t.runtime.seconds;
  const poster = imageUrl(t.primaryImage && t.primaryImage.url, 600);
  const genres = ((t.titleGenres && t.titleGenres.genres) || []).map((g) => g.genre && g.genre.text).filter(Boolean);
  const out = {
    title: t.titleText && t.titleText.text,
    overview: t.plot && t.plot.plotText && t.plot.plotText.plainText,
    poster,
    backdrop: imageUrl(t.primaryImage && t.primaryImage.url, 1280),
    year: t.releaseYear && t.releaseYear.year != null ? String(t.releaseYear.year) : undefined,
    genres,
    runtimeMinutes: secs ? Math.round(secs / 60) : undefined,
    ratings,
    cast,
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
};

export const meta = async (query) => {
  const id = query && query.ids && query.ids.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  return cached(`imdb.meta.${id}.${(query && query.lang) || ""}`, HALF_DAY, async () => {
    const data = await gql(QUERY, { id });
    return data && data.title ? build(data.title) : null;
  });
};
