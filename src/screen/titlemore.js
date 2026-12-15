// Title sub-screens beyond title.js: full cast, releases, akas, locations, taglines, synopsis, connections, versions, crazy credits, FAQ, a person's episodes.
import { op, gql } from "../net.js";
import { edges, fmtDate } from "../parse.js";
import { fullCastPage } from "../credits.js";
import { MAX_PAGED } from "./state.js";
import { navTap, tap, button, empty, entryList } from "./ui.js";
import { cut, factCard, sectionTitle, dataTable, shortImg, fullImg } from "./blocks.js";

const T = 9000; // per-request cap (ms)
const MAX_VM = 11000; // vm bytes: paging stops below the 12 KB screen cap
const langOf = (ctx) => (ctx?.lang === "en" ? "en" : "es");
const txt = (text, style, extra) => ({ type: "Text", text: String(text), ...(style ? { style } : {}), ...extra });
const nameOf = (n) => n?.ignoreUseGetUserPreferredTitleTxt?.text || "";
const titled = (es, en, vm, children) => ({
  type: "Column", gap: 12, children: [{ type: "Text", text: vm.name ? `${es} · ${vm.name}` : es, textEn: vm.name ? `${en} · ${vm.name}` : en, style: "h2" }, ...children.filter(Boolean)],
});
const notFound = () => kino.error("not_found", "title not found", { userMessage: "No encontramos ese título en IMDb." });
// Titles whose query has no title text still get a header (one tiny extra request).
const NAME_Q = `query($id: ID!) { title(id: $id) { ignoreUseGetUserPreferredTitleTxt: titleText{text} } }`;
// The name is optional: a failed request leaves the header without it.
const titleName = async (t, id) => nameOf(t) || nameOf((await gql(NAME_Q, { id }, { timeoutMs: T }).catch(() => ({}))).title);

// A page past the byte budget drops its tail and stops paging (the cursor would skip the dropped items).
function fit(vm) {
  while (vm.items.length > 1 && (vm.items.length > MAX_PAGED || JSON.stringify(vm).length > MAX_VM)) {
    vm = { ...vm, items: vm.items.slice(0, -1) };
    delete vm.next;
  }
  return vm;
}
const moreBtn = (route, vm) => (vm.next ? button(["Más", "More"], tap("more", { route, params: { id: vm.id } })) : null);

// conn(t): the paged connection; item(node): compact item or null; vars(id, after): variables; cursor:false when the query has no `after`.
function paged(route, run, { conn, item, vars, es, en, none, body, size = 30, cursor = true }) {
  const page = async (id, after) => {
    const d = await run(vars(id, after || "", size), { timeoutMs: T });
    const t = d?.title;
    if (!t) throw notFound();
    const c = conn(t) || {};
    const next = cursor && c.pageInfo?.hasNextPage ? c.pageInfo.endCursor : undefined;
    return { t, items: edges(c).map(item).filter(Boolean), total: c.total, next };
  };
  return {
    async load({ id }) {
      const p = await page(id);
      return fit({ id, name: await titleName(p.t, id), total: p.total, items: p.items, ...(p.next ? { next: p.next } : {}) });
    },
    async more(vm, { id }) {
      if (!vm.next) return vm;
      const p = await page(id || vm.id, vm.next);
      const { next, ...rest } = vm;
      return fit({ ...rest, items: vm.items.concat(p.items), ...(p.next ? { next: p.next } : {}) });
    },
    view: (vm, ctx) => titled(es, en, vm, vm.items.length ? [body(vm, ctx), moreBtn(route, vm)] : [empty(none)]),
  };
}

const pad = (n) => String(n).padStart(2, "0");
const dateOf = (r, lang) => (r.m && r.d ? fmtDate(`${r.y}-${pad(r.m)}-${pad(r.d)}`, lang) : String(r.y || ""));
const rows = (key, make) => (vm, ctx) => dataTable(vm.items.map((x) => make(x, langOf(ctx))), { key });
const cards = (key, make) => (vm) => ({ type: "Column", gap: 8, children: vm.items.map((x, i) => make(x, key + i)) });

const titleReleases = paged("titleReleases", (v, o) => op("TitleReleaseDatesQuery", v, o), {
  es: "Estrenos por país", en: "Release dates", none: ["Sin estrenos", "No release dates"],
  vars: (id, after, first) => ({ tconst: id, first, after }),
  conn: (t) => t.releaseDates,
  item: (n) => n.country?.text && n.year && { c: n.country.text, y: n.year, m: n.month || 0, d: n.day || 0, a: cut((n.attributes || []).map((a) => a.text).filter(Boolean).join(", "), 60) },
  body: rows("rel", (x, lang) => [x.c, [dateOf(x, lang), x.a].filter(Boolean).join(" · ")]),
});

const titleAkas = paged("titleAkas", (v, o) => op("TitleAkasQuery", v, o), {
  es: "Títulos en otros países", en: "Also known as", none: ["Sin otros títulos", "No other titles"],
  vars: (id, after, limit) => ({ id, limit, ...(after ? { after } : {}) }),
  conn: (t) => t.akas,
  item: (n) => n.displayableProperty?.value?.plainText && { c: [n.country?.text, n.language?.text].filter(Boolean).join(" · "), t: cut(n.displayableProperty.value.plainText, 120) },
  body: rows("aka", (x) => [x.c || "—", x.t]),
});

const titleLocations = paged("titleLocations", (v, o) => op("TitleFilmingLocationsQuery", v, o), {
  es: "Locaciones", en: "Filming locations", none: ["Sin locaciones", "No filming locations"],
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t) => t.filmingLocations,
  item: (n) => n.displayableProperty?.value?.plainText && { t: cut(n.displayableProperty.value.plainText, 120), a: cut(n.attributes?.[0]?.text, 160) },
  body: cards("tl", (x, key) => ({ type: "Card", variant: "outlined", key, gap: 4, children: [txt(x.t, "h5"), ...(x.a ? [txt(x.a, "caption", { color: "muted" })] : [])] })),
});

// Taglines and alternate versions have no cursor: one bigger page.
const titleTaglines = paged("titleTaglines", (v, o) => op("TitleTaglinesQuery", v, o), {
  es: "Lemas", en: "Taglines", none: ["Sin lemas", "No taglines"], cursor: false, size: 25,
  vars: (id, _after, number) => ({ id, number }),
  conn: (t) => t.taglines,
  item: (n) => n.text && { t: cut(n.text, 200) },
  body: cards("tt", (x, key) => factCard(x.t, key)),
});

const titleVersions = paged("titleVersions", (v, o) => op("TitleAlternateVersionsQuery", v, o), {
  es: "Versiones alternativas", en: "Alternate versions", none: ["Sin versiones alternativas", "No alternate versions"], cursor: false, size: 12,
  vars: (id, _after, number) => ({ id, number }),
  conn: (t) => t.alternateVersions,
  item: (n) => n.text?.plainText && { t: cut(n.text.plainText, 700) },
  body: cards("tv", (x, key) => factCard(x.t, key)),
});

const titleCrazyCredits = paged("titleCrazyCredits", (v, o) => op("TitleCrazyCreditsQuery", v, o), {
  es: "Créditos curiosos", en: "Crazy credits", none: ["Sin créditos curiosos", "No crazy credits"], size: 12,
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t) => t.crazyCredits,
  item: (n) => n.text?.plainText && { t: cut(n.text.plainText, 600) },
  body: cards("tz", (x, key) => factCard(x.t, key)),
});

const titleFaq = paged("titleFaq", (v, o) => op("TitleFaqQuery", v, o), {
  es: "Preguntas frecuentes", en: "FAQ", none: ["Sin preguntas frecuentes", "No FAQ"], size: 8,
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t) => t.faqs,
  item: (n) => n.question?.plainText && n.answer?.expandedMarkdown && { q: cut(n.question.plainText, 220), a: cut(n.answer.expandedMarkdown, 700), s: !!n.isSpoiler },
  // A spoiler answer stays folded until tapped.
  body: cards("tf", (x, key) => ({
    type: "Card", variant: "outlined", key, gap: 8, children: [
      txt(x.q, "h5"),
      ...(x.s
        ? [{ type: "Badge", text: "Spoiler", color: "warning" }, { type: "ExpansionTile", key: key + "-x", items: [{ key: "a", title: "Mostrar respuesta", titleEn: "Show answer", children: [txt(x.a)] }] }]
        : [txt(x.a)]),
    ],
  })),
});

const titleConnections = paged("titleConnections", (v, o) => op("TitleConnectionsQuery", v, o), {
  es: "Conexiones", en: "Connections", none: ["Sin conexiones", "No connections"],
  vars: (id, after, first) => ({ id, first, ...(after ? { after } : {}) }),
  conn: (t) => t.connections,
  item: (n) => n.associatedTitle?.id && nameOf(n.associatedTitle) && { id: n.associatedTitle.id, t: cut(nameOf(n.associatedTitle), 100) },
  body: (vm) => entryList(vm.items.map((x) => ({ title: x.t, onTap: navTap("title", { id: x.id }) })), { key: "tc" }),
});

// The synopsis is long (up to ~17 KB): one plot, cut to what fits the vm; the spoiler warning goes first.
const titleSynopsis = {
  async load({ id }) {
    const d = await op("TitlePlotSynopsisQuery", { tconst: id, first: 1, after: "", contributionContext: { returnUrl: "" } }, { timeoutMs: T });
    if (!d?.title) throw notFound();
    const text = edges(d.title.plots)[0]?.plotText?.plainText || "";
    return { id, name: await titleName(d.title, id), text: cut(text, 9000) };
  },
  view: (vm) => titled("Sinopsis completa", "Full synopsis", vm, vm.text ? [
    { type: "Card", variant: "outlined", key: "spoil", children: [txt("Esta sinopsis cuenta toda la trama, con spoilers.", "label", { textEn: "This synopsis tells the whole plot, spoilers included.", color: "warning" })] },
    ...vm.text.split(/\n\s*\n/).map((p, i) => ({ ...txt(p), key: "sy" + i })),
  ] : [empty(["Sin sinopsis completa", "No full synopsis"])]),
};

// ---- full cast and crew: grouped by job, paged by IMDb cursor ----
const mapCast = (p) => ({ p: p.id, n: p.name, ...(p.image ? { i: shortImg(p.image) } : {}), j: p.job, ...(p.character ? { c: cut(p.character, 60) } : {}), ...(p.episodes > 0 ? { e: p.episodes } : {}) });
const castRow = (x, id, key) => ({
  type: "Row", key, gap: 12, crossAxisAlignment: "center", onTap: navTap("person", { id: x.p }), children: [
    { type: "CircleAvatar", radius: 24, ...(x.i ? { image: fullImg(x.i) } : {}), text: x.n.slice(0, 2).toUpperCase(), labelText: x.n },
    { type: "Column", flex: 1, gap: 4, children: [txt(x.n, "h5", { maxLines: 1 }), ...(x.c ? [txt(x.c, "caption", { color: "muted", maxLines: 1 })] : [])] },
    ...(x.e ? [button([`Episodios (${x.e})`, `Episodes (${x.e})`], navTap("titlePersonEpisodes", { id, nm: x.p }))] : []),
  ],
});
const titleCast = {
  async load({ id }) {
    const [p, name] = await Promise.all([fullCastPage(id, undefined, { first: 40, timeoutMs: T }), gql(NAME_Q, { id }, { timeoutMs: T }).catch(() => ({}))]);
    if (!p) throw notFound();
    return fit({ id, name: nameOf(name.title), items: p.people.map(mapCast), ...(p.next ? { next: p.next } : {}) });
  },
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const p = await fullCastPage(id || vm.id, vm.next, { first: 40, timeoutMs: T });
    const { next, ...rest } = vm;
    return fit({ ...rest, items: vm.items.concat((p?.people || []).map(mapCast)), ...(p?.next ? { next: p.next } : {}) });
  },
  view: (vm) => {
    const out = [];
    let job = null;
    vm.items.forEach((x, i) => {
      if (x.j !== job) { job = x.j; out.push(sectionTitle(job, { key: "tcj" + i })); }
      out.push(castRow(x, vm.id, "tc" + i));
    });
    return titled("Reparto y equipo", "Full cast and crew", vm, vm.items.length ? [{ type: "Column", gap: 12, children: out }, moreBtn("titleCast", vm)] : [empty(["Sin reparto", "No cast"])]);
  },
};

// ---- a person's episodes in a series ----
const epItem = (n) => n.title?.id && { id: n.title.id, t: cut(nameOf(n.title), 100), s: [n.title.series?.displayableEpisodeNumber?.displayableSeason?.text && `T${n.title.series.displayableEpisodeNumber.displayableSeason.text}`, n.title.series?.displayableEpisodeNumber?.episodeNumber?.text && `E${n.title.series.displayableEpisodeNumber.episodeNumber.text}`].filter(Boolean).join(" "), y: n.title.releaseYear?.startYear || 0 };
const epPage = async (id, nm, after) => {
  const d = await op("EpisodesByNameForSeasonViaTitleQuery", { tConst: id, nConst: nm, first: 40, ...(after ? { after } : {}), titleEpisodeCreditsFilter: {} }, { timeoutMs: T });
  const c = d?.title?.episodeCredits;
  return { items: edges(c).map((e) => e.title && epItem(e)).filter(Boolean), next: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : undefined };
};
const titlePersonEpisodes = {
  async load({ id, nm }) {
    const [d, p] = await Promise.all([
      op("EpisodesByNameOverviewViaTitleQuery", { nConst: nm, tConst: id, titleCreditsV2Filter: {}, titleEpisodeCreditsFilter: {} }, { timeoutMs: T }),
      epPage(id, nm),
    ]);
    if (!d?.title) throw notFound();
    return fit({ id, nm, name: nameOf(d.title), who: d.name?.nameText?.text || "", total: d.credits?.episodeCredits?.total, items: p.items, ...(p.next ? { next: p.next } : {}) });
  },
  async more(vm, { id, nm }) {
    if (!vm.next) return vm;
    const p = await epPage(id || vm.id, nm || vm.nm, vm.next);
    const { next, ...rest } = vm;
    return fit({ ...rest, items: vm.items.concat(p.items), ...(p.next ? { next: p.next } : {}) });
  },
  view: (vm) => ({
    type: "Column", gap: 12, children: [
      { type: "Text", text: `Episodios de ${vm.who || "esta persona"}`, textEn: `Episodes of ${vm.who || "this person"}`, style: "h2" },
      vm.name ? txt(vm.name, "caption", { color: "muted" }) : null,
      vm.items.length ? entryList(vm.items.map((x) => ({ title: x.t, subtitle: [x.s, x.y || ""].filter(Boolean).join(" · "), onTap: navTap("title", { id: x.id }) })), { key: "pe" }) : empty(["Sin episodios", "No episodes"]),
      vm.next ? button(["Más", "More"], tap("more", { route: "titlePersonEpisodes", params: { id: vm.id, nm: vm.nm } })) : null,
    ].filter(Boolean),
  }),
};

export const tabs = [];
export const routes = { titleCast, titleReleases, titleAkas, titleLocations, titleTaglines, titleSynopsis, titleConnections, titleVersions, titleCrazyCredits, titleFaq, titlePersonEpisodes };
export const events = {};
