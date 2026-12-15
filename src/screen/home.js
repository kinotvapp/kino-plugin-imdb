// Inicio tab + the "Ver más" grid route. Network only in load/more; view is pure.
import { fetchRow } from "../catalog.js";
import { op, EXAMPLES } from "../net.js";
import { edges, personItem, titleItem, fmtDate } from "../parse.js";
import { appendUnique } from "./state.js";
import { tap, navTap, hero, titleRow, titleGridView, personRow, entryList, button, empty } from "./ui.js";

const PER_ROW = 8;
const PRIME = "streaming:amzn1.imdb.w2w.provider.prime_video.PRIME";
const ROW_IDS = ["popular", "boxoffice", "comingsoon", "fanfavorites", "trailers", PRIME];
const AMAZON = "https://m.media-amazon.com/images/M/";

// Compact items keep the vm small (<= 12 KB): the common poster prefix is dropped and re-added in `fat`.
export const slim = (it) => ({
  id: it.id, title: it.title, kind: it.kind, ...(it.year ? { year: it.year } : {}),
  ...(it.poster ? { poster: it.poster.startsWith(AMAZON) ? it.poster.slice(AMAZON.length) : it.poster } : {}),
});
export const fat = (it) => ({ ...it, ...(it.poster && !it.poster.startsWith("https://") ? { poster: AMAZON + it.poster } : {}) });
export const slimPerson = (p) => ({
  id: p.id, name: p.name, ...(p.subtitle ? { subtitle: p.subtitle } : {}),
  ...(p.image ? { image: p.image.startsWith(AMAZON) ? p.image.slice(AMAZON.length) : p.image } : {}),
});
export const fatPerson = (p) => ({ ...p, ...(p.image && !p.image.startsWith("https://") ? { image: AMAZON + p.image } : {}) });

async function heroTrailer() {
  const conn = (await op("TopTrendingVideoTrailersQuery", { first: 3 })).topTrendingTitles;
  for (const n of edges(conn)) {
    const v = n.item?.latestTrailer;
    const it = titleItem(v?.primaryTitle);
    if (v?.id && it) {
      return { vid: v.id, id: it.id, title: it.title, year: it.year, image: v.thumbnail?.url || it.poster, text: (v.description?.value || "").slice(0, 600) };
    }
  }
  return null;
}

async function bornToday() {
  const d0 = new Date(Date.now()); // local date: "born today" is the person's calendar day
  const today = "--" + String(d0.getMonth() + 1).padStart(2, "0") + "-" + String(d0.getDate()).padStart(2, "0");
  const ids = edges((await op("BornTodayQuery", { today, limit: 12 })).bornToday).map((n) => n.id);
  if (!ids.length) return [];
  const d = await op("NamesMetadataQuery", { ...EXAMPLES.NamesMetadataQuery, ids, knownForLimit: 1 });
  const byId = new Map((d.names || []).filter(Boolean).map((n) => [n.id, n]));
  return ids.map((id) => personItem(byId.get(id))).filter(Boolean).map(slimPerson);
}

async function latestNews() {
  const conn = (await op("NewsByCategoryQuery", { category: "TOP", first: 3, after: null })).news;
  return edges(conn).map((n) => ({
    id: n.id, title: n.articleTitle?.plainText, date: String(n.date || "").slice(0, 10), src: n.source?.homepage?.label,
  })).filter((n) => n.id && n.title);
}

// titleCard keys are per title, so a title can appear in one row only: later rows skip repeats.
function dedupe(rows) {
  const seen = new Set();
  return rows.map((r) => ({ ...r, items: r.items.filter((i) => !seen.has(i.id) && seen.add(i.id)) })).filter((r) => r.items.length);
}

async function load() {
  const [h, born, news, ...rows] = await Promise.allSettled([
    heroTrailer(), bornToday(), latestNews(),
    ...ROW_IDS.map(async (id) => {
      const r = await fetchRow(id);
      return { id, title: id === PRIME ? ["Prime Video", "Prime Video"] : r.title, items: r.items.slice(0, PER_ROW + 4).map(slim) };
    }),
  ]);
  const vm = {
    hero: h.status === "fulfilled" ? h.value : null,
    rows: dedupe(rows.filter((r) => r.status === "fulfilled").map((r) => r.value)).map((r) => ({ ...r, items: r.items.slice(0, PER_ROW) })),
    born: born.status === "fulfilled" ? born.value : [],
    news: news.status === "fulfilled" ? news.value : [],
  };
  if (!vm.hero && !vm.rows.length) throw kino.error("unavailable", "home empty", { userMessage: "IMDb no respondió. Prueba de nuevo en un momento." });
  return vm;
}

function view(vm, ctx) {
  const lang = ctx?.lang === "en" ? "en" : "es";
  const out = [];
  if (vm.hero) {
    out.push(hero(ctx, {
      image: vm.hero.image, title: vm.hero.title, subtitle: vm.hero.year ? String(vm.hero.year) : undefined, text: vm.hero.text,
      buttons: [button(["Ver tráiler", "Watch trailer"], navTap("trailer", { videoId: vm.hero.vid }), { primary: true }), button(["Ficha", "Details"], navTap("title", { id: vm.hero.id }))],
    }));
  }
  for (const r of vm.rows) out.push(titleRow(r.title, r.items.map(fat), { more: navTap("grid", { rowId: r.id }) }));
  if (vm.born?.length) out.push(personRow(["Nacidos hoy", "Born today"], vm.born.map(fatPerson)));
  if (vm.news?.length) {
    out.push({
      type: "Column", gap: 8, children: [
        { type: "Text", text: "Últimas noticias", textEn: "Latest news", style: "h3" },
        entryList(vm.news.map((n) => ({ title: n.title, subtitle: [n.src, fmtDate(n.date, lang)].filter(Boolean).join(" · "), onTap: navTap("article", { id: n.id }) }))),
      ],
    });
  }
  return { type: "Column", gap: 16, children: out };
}

export const tabs = [{ id: "home", label: ["Inicio", "Home"], order: 1, icon: "home", load, view }];

export const routes = {
  grid: {
    async load({ rowId }) {
      const r = await fetchRow(rowId);
      return { rowId, title: r.title, items: r.items.map(slim), ...(r.next ? { next: r.next } : {}) };
    },
    // The row's name is the screen heading (a root ListView has no header slot; a heading item would take a grid cell).
    title: (vm) => vm.title,
    view(vm) {
      if (!vm.items.length) return empty(["Sin resultados", "No results"]);
      return titleGridView(vm.items.map(fat), { onEndReached: vm.next ? tap("more", { route: "grid", params: { rowId: vm.rowId } }) : undefined, done: !vm.next });
    },
    async more(vm, { rowId }) {
      if (!vm.next) return vm;
      const r = await fetchRow(rowId, vm.next);
      const { next, ...rest } = vm;
      const { items, capped } = appendUnique(rest.items, r.items.map(slim));
      return { ...rest, items, ...(r.next && !capped ? { next: r.next } : {}) };
    },
  },
};
export const events = {};
