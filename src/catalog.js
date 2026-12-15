// Native catalog: Home rows, "Ver más" pages, categories, launcher widget and episodes.
import { op, cached, EXAMPLES } from "./net.js";
import { titleItem, edges, imageUrl } from "./parse.js";
import { t } from "./i18n.js";

const TTL = 30 * 60 * 1000;
const PAGE = 50;
const STEP = { timeoutMs: 9000 }; // each of two chained requests must fit the 20 s budget together

const withOpen = (it) => ({ ...it, open: { screen: { args: { route: "title", params: { id: it.id } } } } });
const items = (nodes) => nodes.map(titleItem).filter(Boolean);
// Cursors can be long; storage keys max 256 chars.
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length; };
const dayIso = (plus = 0) => new Date(Date.now() + plus * 86400000).toISOString().slice(0, 10);

// The list-style queries answer everything at once: the cursor is an offset into that list.
const paged = (key, load) => async (cursor) => {
  const all = await cached(`imdb.list.${key}`, TTL, load);
  const from = Number(cursor) || 0;
  const next = from + PAGE < all.length ? String(from + PAGE) : undefined;
  return { items: all.slice(from, from + PAGE), next };
};

// ComingSoon, FanFavorites and StreamingPicks only return ids: hydrate them.
async function hydrate(ids) {
  if (!ids.length) return [];
  const ex = EXAMPLES.TitlesPersistedMetadataQuery;
  const d = await op("TitlesPersistedMetadataQuery", { ...ex, tconsts: ids.slice(0, PAGE), includeWatchOptions: false }, STEP);
  const byId = new Map((d.titles || []).filter(Boolean).map((n) => [n.id, n]));
  return items(ids.map((id) => byId.get(id)).filter(Boolean));
}

const meter = (type) => paged(`meter.${type}`, async () => items(edges((await op("TopMeterTitlesQuery", { first: 100, filter: { topMeterTitlesType: type } })).topMeterTitles)));
const chart = (type) => paged(`chart.${type}`, async () => items(edges((await op("TitleChartRankingsQuery", { first: 250, input: { rankingsChartType: type } })).titleChartRankings).map((n) => n.item)));
const nextOf = (conn) => (conn?.pageInfo?.hasNextPage ? { next: conn.pageInfo.endCursor } : {});

export const ROWS = {
  popular: { title: ["Populares", "Popular"], load: meter("ALL") },
  popularmovies: { title: ["Películas populares", "Popular movies"], load: meter("MOVIE") },
  populartv: { title: ["Series populares", "Popular series"], load: meter("TV") },
  boxoffice: {
    title: ["Taquilla", "Box office"],
    load: paged("boxoffice", async () => {
      const d = await op("TopGrossingReleasesQuery", { first: 10 });
      return items(edges(d.topGrossingReleases).flatMap((n) => (n.release?.titles || []).slice(0, 1)));
    }),
  },
  trailers: {
    title: ["Tráilers", "Trailers"],
    async load(cursor) {
      const conn = (await op("TopTrendingVideoTrailersQuery", { first: 25, after: cursor || null })).topTrendingTitles;
      return { items: items(edges(conn).map((n) => n.item?.latestTrailer?.primaryTitle)), ...nextOf(conn) };
    },
  },
  comingsoon: {
    title: ["Próximamente", "Coming soon"],
    async load(cursor) {
      const conn = (await op("ComingSoonQuery", {
        limit: 25, after: cursor || null, afterDate: dayIso(), beforeDate: dayIso(120), comingSoonType: "MOVIE",
      }, STEP)).comingSoon;
      return { items: await hydrate(edges(conn).map((n) => n.id)), ...nextOf(conn) };
    },
  },
  fanfavorites: {
    title: ["Favoritas de los fans", "Fan favorites"],
    load: paged("fanfavorites", async () => hydrate(edges((await op("FanFavoritesQuery", { first: PAGE }, STEP)).fanPicksTitles).map((n) => n.id))),
  },
  top250movies: { title: ["Top 250 películas", "Top 250 movies"], load: chart("TOP_250") },
  top250tv: { title: ["Top 250 series", "Top 250 series"], load: chart("TOP_250_TV") },
};

export const GENRES = {
  Action: ["Acción", "Action"], Adventure: ["Aventura", "Adventure"], Animation: ["Animación", "Animation"],
  Biography: ["Biografía", "Biography"], Comedy: ["Comedia", "Comedy"], Crime: ["Crimen", "Crime"],
  Documentary: ["Documental", "Documentary"], Drama: ["Drama", "Drama"], Family: ["Familiar", "Family"],
  Fantasy: ["Fantasía", "Fantasy"], History: ["Historia", "History"], Horror: ["Terror", "Horror"],
  Music: ["Música", "Music"], Mystery: ["Misterio", "Mystery"], Romance: ["Romance", "Romance"],
  "Sci-Fi": ["Ciencia ficción", "Sci-Fi"], Sport: ["Deporte", "Sport"], Thriller: ["Suspense", "Thriller"],
  War: ["Bélica", "War"], Western: ["Wéstern", "Western"],
};

function dynamicRow(rowId) {
  const [kind, ...rest] = rowId.split(":");
  const arg = rest.join(":");
  if (kind === "genre" && GENRES[arg]) {
    return {
      title: GENRES[arg],
      async load(cursor) {
        const conn = (await op("AdvancedTitleSearchQuery", {
          limit: PAGE, includeReleaseDates: false, after: cursor || null,
          sort: { sortBy: "POPULARITY", sortOrder: "ASC" },
          genre: { allGenreIds: [arg] }, titleType: { anyTitleTypeIds: ["movie", "tvSeries"] },
        }, STEP)).advancedTitleSearch;
        // the search only returns ids: hydrate them.
        return { items: await hydrate(edges(conn).map((n) => n.title?.id).filter(Boolean)), ...nextOf(conn) };
      },
    };
  }
  if (kind === "streaming" && arg) {
    return {
      title: ["En streaming", "Streaming"],
      load: paged(`streaming.${arg}`, async () => {
        const d = await op("StreamingPicksQuery", { limit: PAGE, providerIds: [arg] }, STEP);
        return hydrate(edges(d.streamingTitles?.[0]?.titles).map((n) => n.title?.id).filter(Boolean));
      }),
    };
  }
  return null;
}

export async function fetchRow(rowId, cursor) {
  const row = ROWS[rowId] || dynamicRow(String(rowId));
  if (!row) throw kino.error("not_found", `unknown row ${rowId}`, { userMessage: "Esa lista no existe." });
  const page = await cached(`imdb.row.${rowId}.${cursor ? hash(String(cursor)) : ""}`, TTL, async () => {
    const r = await row.load(cursor);
    return { items: r.items.map(withOpen), ...(r.next ? { next: r.next } : {}) };
  });
  return { title: row.title, ...page };
}

export async function home() {
  const ids = ["popular", "boxoffice", "trailers", "comingsoon"];
  const res = await Promise.allSettled(ids.map(async (id) => {
    const r = await fetchRow(id);
    return { id, title: t(...r.title), ref: `row:${id}`, items: r.items.slice(0, 20) };
  }));
  res.forEach((x, i) => { if (x.status === "rejected") kino.log("imdb home row failed", ids[i], String(x.reason && x.reason.message)); });
  return res.filter((x) => x.status === "fulfilled" && x.value.items.length).map((x) => x.value);
}

export async function browse(ref, cursor) {
  const m = /^row:(.+)$/.exec(String(ref || ""));
  if (!m) throw kino.error("not_found", `bad ref ${ref}`, { userMessage: "Esa lista no existe." });
  const { items: its, next } = await fetchRow(m[1], cursor);
  return { items: its, ...(next ? { next } : {}) };
}

export async function categories() {
  return Object.entries(GENRES).map(([g, [es, en]]) => ({ id: `genre-${g}`, title: t(es, en), ref: `row:genre:${g}` }));
}

export async function widget() {
  const { items: its } = await fetchRow("popular");
  return {
    title: "KIMDb",
    items: its.slice(0, 6).map((i) => ({
      title: i.title, subtitle: i.year ? String(i.year) : undefined, image: i.poster, ref: i.ref, kind: i.kind, id: i.id,
    })),
  };
}

const notFound = () => kino.error("not_found", "no episodes", { userMessage: "Esta serie no tiene episodios." });

export async function seasonsOf(tt) {
  const now = new Date();
  const d = await op("EpisodeRatingsSpotlightSeasonsQuery", {
    tConst: tt, first: 100, nowDay: now.getUTCDate(), nowMonth: now.getUTCMonth() + 1, nowYear: now.getUTCFullYear(),
  }, STEP);
  const eps = d.title?.episodes;
  return eps ? edges(eps.displayableSeasons).map((n) => n.season).filter((x) => x != null && x !== "").map(String).slice(0, 50) : [];
}

export async function seasonEpisodes(tt, season) {
  const d = await op("EpisodeRatingsSpotlightEpisodesQuery", { tConst: tt, season: String(season), first: 250 }, STEP);
  const sn = Number(season);
  return edges(d.title?.episodes?.episodes).flatMap((n) => {
    const number = Number(n.series?.displayableEpisodeNumber?.episodeNumber?.episodeNumber);
    if (!(number >= 1)) return []; // 0 = unaired pilots / extras IMDb lists under the season
    const r = n.releaseDate;
    const airDate = r?.year && r.month && r.day ? `${r.year}-${String(r.month).padStart(2, "0")}-${String(r.day).padStart(2, "0")}` : undefined;
    const e = {
      season: sn >= 1 ? sn : undefined, number, ref: `episode:${n.id}`, title: n.titleText?.text,
      still: imageUrl(n.primaryImage?.url, 400), overview: n.plot?.plotText?.plainText, airDate,
      runtimeMinutes: n.runtime?.seconds ? Math.round(n.runtime.seconds / 60) : undefined,
      rating: n.ratingsSummary?.aggregateRating,
    };
    return [Object.fromEntries(Object.entries(e).filter(([, v]) => v != null && v !== ""))];
  });
}

// ref: "title:<tt>" (first season) or "title:<tt>:s<season>" (a season item from `seasons`).
export async function episodes(ref) {
  const m = /^title:(tt\d+)(?::s(\w+))?$/.exec(String(ref || ""));
  if (!m) throw notFound();
  const tt = m[1];
  const seasons = await seasonsOf(tt);
  if (!seasons.length) throw notFound();
  const current = m[2] && seasons.includes(m[2]) ? m[2] : seasons[0];
  const list = await seasonEpisodes(tt, current);
  if (!list.length) throw notFound();
  return {
    series: { ids: { imdb: tt } },
    seasons: seasons.map((s) => ({
      id: `${tt}-s${s}`, ref: `title:${tt}:s${s}`, title: t(`Temporada ${s}`, `Season ${s}`),
      ...(Number(s) >= 1 ? { number: Number(s) } : {}), ...(s === current ? { current: true } : {}),
    })),
    episodes: list,
  };
}
