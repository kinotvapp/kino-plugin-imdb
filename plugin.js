// src/catalog.js
var home = async () => [];
var browse = async () => ({ items: [] });
var categories = async () => [];
var widget = async () => null;
var episodes = async () => ({ episodes: [] });

// src/net.js
var GRAPHQL = "https://caching.graphql.imdb.com/";
var APP_VERSION = "9.3.8.109380300";
var UNAVAILABLE = "IMDb no respondi\xF3. Prueba de nuevo en un momento.";
var unavailable = (detail) => kino.error("unavailable", detail, { userMessage: UNAVAILABLE });
var digits = (n) => String(Math.floor(Math.random() * 9 * 10 ** (n - 1)) + 10 ** (n - 1));
function sessionId() {
  let id = kino.storage.get("imdb.sessionId");
  if (!id) {
    id = `${digits(3)}-${digits(7)}-${digits(7)}`;
    kino.storage.set("imdb.sessionId", id);
  }
  return id;
}
function dataLang() {
  const l = kino.config.get("language");
  if (l === "es" || l === "en") return l;
  return String(kino.lang || "es").toLowerCase().startsWith("en") ? "en" : "es";
}
function headers() {
  return {
    "x-imdb-client-name": "imdb-app-android",
    "x-imdb-client-version": APP_VERSION,
    "x-imdb-user-language": dataLang() === "en" ? "en-US" : "es-ES",
    "x-imdb-user-country": kino.config.get("country") || "US",
    "content-type": "application/json",
    "x-amzn-sessionid": sessionId()
  };
}
async function getJson(url, init) {
  let res;
  try {
    res = await kino.fetch(url, { timeoutMs: 15e3, ...init });
  } catch (e) {
    throw unavailable(`fetch failed: ${e && e.message}`);
  }
  let json = null;
  try {
    json = res.json();
  } catch (_) {
  }
  if (!res.ok && !(json && json.data)) throw unavailable(`HTTP ${res.status}`);
  return json;
}
async function gql(query, variables = {}) {
  const json = await getJson(GRAPHQL, { method: "POST", headers: headers(), body: { json: { query, variables } } });
  if (json && json.errors) kino.log("imdb graphql errors", JSON.stringify(json.errors).slice(0, 500));
  if (!json || !json.data) throw unavailable("no data");
  return json.data;
}
async function cached(key, ttlMs, fn) {
  const hit = kino.storage.get(key);
  if (hit != null) {
    try {
      return JSON.parse(hit);
    } catch (_) {
    }
  }
  const value = await fn();
  if (value !== void 0) kino.storage.set(key, JSON.stringify(value), { ttlMs });
  return value;
}

// src/parse.js
var edges = (conn) => (conn?.edges || []).map((e) => e && e.node).filter(Boolean);
function imageUrl(url, width) {
  if (typeof url !== "string" || !/^https?:\/\/m\.media-amazon\.com\/images\/M\//.test(url)) return url;
  return url.replace(/\._V1_.*?(\.\w+)$/, `._V1_QL75_UX${width}_$1`);
}

// src/meta.js
var QUERY = `query KinoMeta($id: ID!) { title(id: $id) {
  titleText { text } releaseYear { year }
  primaryImage { url } plot { plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;
var HALF_DAY = 12 * 3600 * 1e3;
var build = (t) => {
  const ratings = [];
  const imdb = t.ratingsSummary && t.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t.metacritic && t.metacritic.metascore && t.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const cast = (t.principalCreditsV2 && t.principalCreditsV2[0] && t.principalCreditsV2[0].credits || []).slice(0, 20).map((c) => {
    const name = c.name && c.name.nameText && c.name.nameText.text;
    if (!name) return null;
    const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
    const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
    return { name, ...character && { character }, ...photo && { photo } };
  }).filter(Boolean);
  const secs = t.runtime && t.runtime.seconds;
  const poster = imageUrl(t.primaryImage && t.primaryImage.url, 600);
  const genres = (t.titleGenres && t.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean);
  const out = {
    title: t.titleText && t.titleText.text,
    overview: t.plot && t.plot.plotText && t.plot.plotText.plainText,
    poster,
    backdrop: imageUrl(t.primaryImage && t.primaryImage.url, 1280),
    year: t.releaseYear && t.releaseYear.year != null ? String(t.releaseYear.year) : void 0,
    genres,
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    ratings,
    cast
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
};
var meta = async (query) => {
  const id = query && query.ids && query.ids.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  return cached(`imdb.meta.${id}.${query && query.lang || ""}`, HALF_DAY, async () => {
    const data = await gql(QUERY, { id });
    return data && data.title ? build(data.title) : null;
  });
};

// src/video.js
var resolve = async () => {
  throw kino.error("not_found");
};

// src/screen/index.js
var screen = async () => ({ type: "emptyState", title: "IMDb" });
var screenEvent = async () => null;
export {
  browse,
  categories,
  episodes,
  home,
  meta,
  resolve,
  screen,
  screenEvent,
  widget
};
