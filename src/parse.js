// Pure mappers IMDb GraphQL nodes -> Kino items. No network, no kino calls.

export const edges = (conn) => (conn?.edges || []).map((e) => e && e.node).filter(Boolean);

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== ""));

export function imageUrl(url, width) {
  if (typeof url !== "string" || !/^https?:\/\/m\.media-amazon\.com\/images\/M\//.test(url)) return url;
  return url.replace(/\._V1_.*?(\.\w+)$/, `._V1_QL75_UX${width}_$1`);
}

const trim1 = (n) => String(Math.round(n * 10) / 10);

export function fmtRuntime(seconds) {
  const m = Math.round(seconds / 60);
  if (!(m > 0)) return "";
  const h = Math.floor(m / 60);
  if (!h) return `${m}m`;
  return m % 60 ? `${h}h ${m % 60}m` : `${h}h`;
}

export function fmtVotes(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "";
  if (n >= 1e6 || (n >= 1e3 && trim1(n / 1e3) === "1000")) return `${trim1(n / 1e6)}M`;
  if (n >= 1e3) return `${trim1(n / 1e3)}K`;
  return String(n);
}

const SYMBOLS = { USD: "$", EUR: "€", GBP: "£" };
export function fmtMoney({ amount, currency } = {}) {
  const v = fmtVotes(amount);
  if (!v) return "";
  return `${SYMBOLS[currency] ?? `${currency || ""} `}${v}`;
}

const MONTHS = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
// No Intl in QuickJS: format "YYYY-MM-DD" by hand.
export function fmtDate(iso, lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return String(iso || "");
  const es = lang !== "en";
  const mon = MONTHS[es ? "es" : "en"][Number(m[2]) - 1];
  return es ? `${Number(m[3])} ${mon} ${m[1]}` : `${mon} ${Number(m[3])}, ${m[1]}`;
}

export function titleItem(node) {
  const id = node && node.id;
  const title = (node?.ignoreUseGetUserPreferredTitleTxt || node?.titleText)?.text;
  if (!id || !title) return null;
  const t = node.titleType || {};
  const rs = node.ratingsSummary || {};
  const genres = (node.titleGenres?.genres || node.genres?.genres || []).map((g) => g?.genre?.text || g?.text).filter(Boolean).map((g) => g.slice(0, 30)).slice(0, 5);
  const poster = node.primaryImage?.url && imageUrl(node.primaryImage.url, 300);
  return clean({
    id,
    ref: `title:${id}`,
    title,
    kind: t.canHaveEpisodes || t.id === "tvSeries" || t.id === "tvMiniSeries" ? "series" : "movie",
    year: node.releaseYear?.startYear,
    poster: poster && poster.length <= 2048 ? poster : undefined,
    overview: node.plot?.plotText?.plainText,
    rating: rs.aggregateRating,
    genres: genres.length ? genres : undefined,
    runtimeMinutes: node.runtime?.seconds ? Math.round(node.runtime.seconds / 60) : undefined,
    ids: { imdb: id },
  });
}

export function personItem(node) {
  if (!node || !node.id) return null;
  const url = node.primaryImage?.url;
  const subtitle = (node.primaryProfessions || []).map((p) => p?.category?.text).filter(Boolean).slice(0, 3).join(", ");
  return clean({ id: node.id, name: node.nameText?.text, image: url && imageUrl(url, 300), subtitle });
}
