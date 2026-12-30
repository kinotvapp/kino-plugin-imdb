import OPERATIONS from "./data/operations.js";
import EXAMPLES from "./data/examples.js";

export { OPERATIONS, EXAMPLES };

const GRAPHQL = "https://caching.graphql.imdb.com/";
const APP_VERSION = "9.3.8.109380300";
const UNAVAILABLE = "IMDb no respondió. Prueba de nuevo en un momento.";

const unavailable = (detail) => kino.error("unavailable", detail, { userMessage: UNAVAILABLE });
const digits = (n) => String(Math.floor(Math.random() * 9 * 10 ** (n - 1)) + 10 ** (n - 1));

export function sessionId() {
  let id = kino.storage.get("imdb.sessionId");
  if (!id) {
    id = `${digits(3)}-${digits(7)}-${digits(7)}`;
    kino.storage.set("imdb.sessionId", id);
  }
  return id;
}

// The language chosen in KIMDb's settings, else the one asked for (Kino's own by default).
export function dataLang(asked = kino.lang) {
  const l = kino.config.get("language");
  if (l === "es" || l === "en") return l;
  return String(asked || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

export function headers(country, language) {
  return {
    "x-imdb-client-name": "imdb-app-android",
    "x-imdb-client-version": APP_VERSION,
    "x-imdb-user-language": language || (dataLang() === "en" ? "en-US" : "es-ES"),
    "x-imdb-user-country": country || kino.config.get("country") || "US",
    "content-type": "application/json",
    "x-amzn-sessionid": sessionId(),
  };
}

async function getJson(url, init) {
  let res;
  try {
    res = await kino.fetch(url, { timeoutMs: 15000, ...init });
  } catch (e) {
    throw unavailable(`fetch failed: ${e && e.message}`);
  }
  let json = null;
  try { json = res.json(); } catch (_) { /* not JSON */ }
  if (!res.ok && !(json && json.data)) throw unavailable(`HTTP ${res.status}`);
  return json;
}

// opts.timeoutMs caps one request (default 15 s): callers chaining requests inside a 20 s budget pass less.
export async function gql(query, variables = {}, { timeoutMs, country, language } = {}) {
  const json = await getJson(GRAPHQL, { method: "POST", headers: headers(country, language), body: { json: { query, variables } }, ...(timeoutMs ? { timeoutMs } : {}) });
  if (json && json.errors) kino.log("imdb graphql errors", JSON.stringify(json.errors).slice(0, 500));
  if (!json || !json.data) throw unavailable("no data");
  return json.data;
}

export async function op(name, variables = {}, opts) {
  if (!Object.prototype.hasOwnProperty.call(OPERATIONS, name)) {
    throw kino.error("not_found", `unknown operation ${name}`, { userMessage: "Esa consulta no existe." });
  }
  return gql(OPERATIONS[name], variables, opts);
}

export async function suggest(q, opts = {}) {
  const url = `https://v3.sg.media-imdb.com/suggestion/a/${encodeURIComponent(String(q).trim())}.json?showOriginalTitles=0`;
  const json = await getJson(url, { headers: headers(), ...(opts.timeoutMs ? { timeoutMs: opts.timeoutMs } : {}) });
  return ((json && json.d) || []).map((d) => ({
    id: d.id, title: d.l, year: d.y, kind: d.qid, image: d.i && d.i.imageUrl, stars: d.s,
  }));
}

// The key carries the data language and country: both change what IMDb answers.
// country (optional) overrides the configured one, in the key too.
export async function cached(key, ttlMs, fn, country) {
  key = `${key}|${dataLang()}|${country || kino.config.get("country") || "US"}`;
  const hit = stored(key);
  if (hit !== undefined) return hit;
  const value = await fn();
  if (value !== undefined) store(key, value, ttlMs);
  return value;
}

// What is kept under [key]; undefined when there is nothing.
export function stored(key) {
  const hit = kino.storage.get(key);
  if (hit != null) { try { return JSON.parse(hit); } catch (_) { /* refetch */ } }
}

export function store(key, value, ttlMs) {
  try { kino.storage.set(key, JSON.stringify(value), { ttlMs }); } catch (e) { kino.log("imdb cache write failed", key, String(e && e.message)); }
}
