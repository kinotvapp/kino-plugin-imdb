// Title page ("ficha") and its sub-routes. load() does the network, view() is pure.
import { gql } from "../net.js";
import { titleItem, personItem, imageUrl, fmtRuntime, fmtVotes, fmtMoney, fmtDate, edges } from "../parse.js";
import { seasonsOf, seasonEpisodes } from "../catalog.js";
import { saveVm, vmKey, appendUnique } from "./state.js";
import { trailerRef } from "../video.js";
import { slim, fat } from "./home.js";
import { navTap, tap, button, watchButton, titleRow, titleGridView, personRow, hero, chipsBar, entryList, linkGrid, textBlock, empty } from "./ui.js";

const cut = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const txt = (text, style, extra) => ({ type: "Text", text: String(text), ...(style ? { style } : {}), ...extra });
const hscroll = (children) => ({ type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 8, children }] });
const badge = (es, en) => ({ type: "Badge", text: es, textEn: en });
const langOf = (ctx) => (ctx?.lang === "en" ? "en" : "es");
const kv = (title, subtitle) => ({ title, subtitle: Array.isArray(subtitle) ? subtitle : String(subtitle) });

const CORE = `query($id: ID!) { title(id: $id) {
 id ignoreUseGetUserPreferredTitleTxt: titleText{text} originalTitleText{text} releaseYear{startYear: year endYear}
 titleType{id canHaveEpisodes} primaryImage{url} runtime{seconds} certificate{rating}
 genres{genres{text}} plot{plotText{plainText}}
 ratingsSummary{aggregateRating voteCount topRanking{rank}} metacritic{metascore{score}}
 prestigiousAwardSummary{nominations wins award{text}} latestTrailer{id}
 images(first:4){edges{node{url width height}}}
}}`;
const PEOPLE = `query($id: ID!) { title(id: $id) {
 cast: principalCreditsV2(filter:{mode:"TOP_CAST"}){credits(limit:15){name{id nameText{text} primaryImage{url}}}}
 groups: principalCreditsV2{credits(limit:3){name{id nameText{text}}}}
 moreLikeThisTitles(first:12){edges{node{id titleText{text} releaseYear{startYear: year} primaryImage{url} ratingsSummary{aggregateRating} titleType{id canHaveEpisodes}}}}
}}`;

// Poster prefix dropped (see home.js slim/fat): ~100 B per item instead of ~215.
const slimTitle = (it) => ({ ...slim(it), ...(it.rating != null ? { rating: it.rating } : {}) });

async function loadTitle({ id }) {
  const [core, people] = await Promise.all([
    gql(CORE, { id }),
    gql(PEOPLE, { id }).catch(() => ({})), // cast and similar are optional
  ]);
  const n = core.title;
  if (!n) throw kino.error("not_found", "title not found", { userMessage: "No encontramos ese título en IMDb." });
  const base = titleItem(n) || { id, title: id, kind: "movie" };
  const p = people.title || {};
  const cast = (p.cast?.[0]?.credits || []).map((c) => personItem(c.name)).filter(Boolean).map(({ id: i, name, image }) => ({ id: i, name, image }));
  const castIds = new Set(cast.map((c) => c.id));
  // Groups come localized; the first group that is not the cast is direction (or creators for series).
  const crew = (p.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name.id)) || [];
  const wide = edges(n.images).find((i) => i.width > i.height);
  const rank = n.ratingsSummary?.topRanking?.rank;
  const aw = n.prestigiousAwardSummary;
  return {
    id, title: base.title, orig: n.originalTitleText?.text !== base.title ? n.originalTitleText?.text : undefined,
    kind: base.kind, year: base.year, endYear: n.releaseYear?.endYear || undefined,
    runtime: n.runtime?.seconds ? fmtRuntime(n.runtime.seconds) : undefined, cert: n.certificate?.rating, genres: base.genres,
    image: imageUrl((wide || n.primaryImage || {}).url, 780), rating: base.rating, votes: fmtVotes(n.ratingsSummary?.voteCount),
    rank: rank <= 250 ? rank : undefined, meta: n.metacritic?.metascore?.score,
    award: aw && (aw.wins || aw.nominations) ? { wins: aw.wins, nom: aw.nominations, name: aw.award?.text } : undefined,
    plot: base.overview, trailer: n.latestTrailer?.id,
    directors: crew.map((c) => c.name.nameText?.text).filter(Boolean),
    cast,
    similar: edges(p.moreLikeThisTitles).map(titleItem).filter(Boolean).map(slimTitle),
  };
}

function viewTitle(vm, ctx) {
  const id = vm.id;
  const sub = [vm.orig, vm.year && (vm.endYear ? `${vm.year}–${vm.endYear}` : vm.year), vm.cert, vm.runtime, (vm.genres || []).join(", ")].filter(Boolean).join(" · ");
  const buttons = [
    watchButton(id, vm.kind),
  ];
  const rate = vm.rating != null && `★ ${vm.rating}${vm.votes ? ` (${vm.votes})` : ""}`;
  const aw = vm.award;
  const chips = [
    rate && badge(rate, rate),
    vm.rank && badge(`Top 250 #${vm.rank}`, `Top 250 #${vm.rank}`),
    vm.meta != null && badge(`Metascore ${vm.meta}`, `Metascore ${vm.meta}`),
    aw && badge(`${aw.wins ? `${aw.wins} victorias` : `${aw.nom} nominaciones`}${aw.name ? ` · ${aw.name}` : ""}`,
      `${aw.wins ? `${aw.wins} wins` : `${aw.nom} nominations`}${aw.name ? ` · ${aw.name}` : ""}`),
  ].filter(Boolean);
  const to = (route) => navTap(route, { id });
  const entries = [
    vm.kind === "series" && { title: ["Episodios", "Episodes"], onTap: navTap("titleEpisodes", { id }) },
    { title: ["Reseñas", "Reviews"], onTap: to("titleReviews") },
    { title: ["Premios", "Awards"], onTap: to("titleAwards") },
    { title: ["Curiosidades", "Trivia"], onTap: to("titleTrivia") },
    { title: ["Guía para padres", "Parents guide"], onTap: to("titleParents") },
    { title: ["Taquilla y ficha técnica", "Box office and tech specs"], onTap: to("titleSpecs") },
    { title: ["Noticias", "News"], onTap: to("titleNews") },
    { title: ["Listas", "Lists"], onTap: to("titleLists") },
  ].filter(Boolean);
  const actions = [
    button(["Videos", "Videos"], navTap("videos", { kind: "title", id })),
    button(["Galería", "Gallery"], navTap("gallery", { kind: "title", id })),
    ...(vm.kind === "series" ? [] : [button(["Horarios en cines", "Showtimes"], navTap("showtimes", { titleId: id }))]),
  ];
  return {
    type: "Column", gap: 16, children: [
      hero(ctx, {
        image: vm.image, title: vm.title, subtitle: sub, buttons,
        ...(vm.trailer ? (vm.playing ? { video: trailerRef(vm.trailer), stop: tap("titleStop", { id }) } : { play: tap("titlePlay", { id }) }) : {}),
      }),
      hscroll(chips),
      hscroll(actions),
      vm.plot && textBlock(["Sinopsis", "Plot"], vm.plot),
      vm.directors?.length ? textBlock(vm.kind === "series" ? ["Creación", "Created by"] : ["Dirección", "Directed by"], vm.directors.join(", ")) : null,
      vm.cast?.length ? personRow(["Reparto", "Cast"], vm.cast.slice(0, 15)) : null,
      linkGrid(entries),
      vm.similar?.length ? titleRow(["Más como esta", "More like this"], vm.similar.map(fat)) : null,
    ].filter(Boolean),
  };
}

// ---- sub-routes: 1-2 queries each ----
const head = (extra = "") => `query($id: ID!) { title(id: $id) { ignoreUseGetUserPreferredTitleTxt: titleText{text} ${extra} } }`;
const nameOf = (n) => n?.ignoreUseGetUserPreferredTitleTxt?.text || "";
const titled = (es, en, vm, children) => ({
  type: "Column", gap: 12, children: [{ type: "Text", text: `${es} · ${vm.name}`, textEn: `${en} · ${vm.name}`, style: "h2" }, ...children.filter(Boolean)],
});

const trivia = {
  async load({ id }) {
    const { title: n } = await gql(head(`trivia(first:40, after:""){total edges{node{isSpoiler text{plainText}}}}`), { id });
    return { name: nameOf(n), items: edges(n.trivia).filter((t) => !t.isSpoiler).map((t) => cut(t.text?.plainText, 360)).slice(0, 15) };
  },
  view: (vm) => titled("Curiosidades", "Trivia", vm, vm.items.length ? vm.items.map((t) => txt(t)) : [empty(["Sin curiosidades", "No trivia"])]),
};

const awards = {
  async load({ id }) {
    const { title: n } = await gql(head(`awardNominations(first:60){total edges{node{isWinner award{text event{text} category{text} year}}}}`), { id });
    const rows = edges(n.awardNominations).map((a) => ({ win: !!a.isWinner, event: a.award?.event?.text, name: a.award?.text, cat: a.award?.category?.text, year: a.award?.year }))
      .sort((a, b) => b.win - a.win).slice(0, 40);
    return { name: nameOf(n), rows };
  },
  view: (vm) => titled("Premios", "Awards", vm, vm.rows.length ? [entryList(vm.rows.map((r) => ({
    title: `${r.win ? "★ " : ""}${r.name || r.event || ""}${r.cat ? ` · ${r.cat}` : ""}`,
    subtitle: [0, 1].map((en) => [r.event, r.year].filter(Boolean).join(" · ") + (r.win ? [" · Ganó", " · Won"] : [" · Nominada", " · Nominated"])[en]),
  })))] : [empty(["Sin premios", "No awards"])]),
};

const REVIEWS = `reviews(first:8, sort:{by:HELPFULNESS_SCORE, order:DESC}, after:""){total edges{node{author{username{text}} authorRating summary{originalText} text{originalText{plainText}} submissionDate spoiler}}}`;
const CRITICS = `metacritic{metascore{score reviewCount} reviews(first:5){edges{node{quote{value} reviewer site score}}}}`;
const reviews = {
  async load({ id }) {
    const { title: n } = await gql(head(REVIEWS + CRITICS), { id });
    return {
      name: nameOf(n), total: n.reviews?.total || 0, meta: n.metacritic?.metascore?.score, metaCount: n.metacritic?.metascore?.reviewCount,
      users: edges(n.reviews).filter((r) => !r.spoiler).map((r) => ({
        by: r.author?.username?.text, rating: r.authorRating, head: cut(r.summary?.originalText, 120), body: cut(r.text?.originalText?.plainText, 420), date: r.submissionDate,
      })),
      critics: edges(n.metacritic?.reviews).map((r) => ({ site: r.site || r.reviewer, score: r.score, quote: cut(r.quote?.value, 240) })),
    };
  },
  view: (vm, ctx) => titled("Reseñas", "Reviews", vm, [
    vm.meta != null ? txt(`Metascore ${vm.meta}${vm.metaCount ? ` · ${vm.metaCount}` : ""}`, "h3") : null,
    ...vm.critics.map((c) => ({ type: "Column", gap: 4, children: [txt(`${c.site || ""}${c.score != null ? ` · ${c.score}` : ""}`, "h4"), txt(c.quote)] })),
    txt(`Reseñas de usuarios (${vm.total})`, "h3", { textEn: `User reviews (${vm.total})` }),
    ...vm.users.map((u) => ({ type: "Column", gap: 4, children: [
      txt(`${u.rating != null ? `★ ${u.rating} · ` : ""}${u.head}`, "h4"), txt(`${u.by || ""}${u.date ? ` · ${fmtDate(u.date, langOf(ctx))}` : ""}`, "caption"), txt(u.body),
    ] })),
  ]),
};

const parents = {
  async load({ id }) {
    const { title: n } = await gql(head(`certificate{rating ratingReason} parentsGuide{categories{category{text} severity{text} totalSeverityVotes}}`), { id });
    return {
      name: nameOf(n), cert: n.certificate?.rating, reason: n.certificate?.ratingReason,
      cats: (n.parentsGuide?.categories || []).map((c) => ({ cat: c.category?.text, sev: c.severity?.text, votes: c.totalSeverityVotes })).filter((c) => c.cat),
    };
  },
  view: (vm) => titled("Guía para padres", "Parents guide", vm, [
    vm.cert ? txt(`${vm.cert}${vm.reason ? ` — ${vm.reason}` : ""}`) : null,
    vm.cats.length ? entryList(vm.cats.map((c) => kv(c.cat, `${c.sev || "—"}${c.votes ? ` · ${c.votes}` : ""}`))) : empty(["Sin guía para padres", "No parents guide"]),
  ]),
};

const SPECS = `budget: productionBudget{budget{amount currency}}
 domesticGross: lifetimeGross(boxOfficeArea: DOMESTIC){total{amount currency}}
 worldwideGross: lifetimeGross(boxOfficeArea: WORLDWIDE){total{amount currency}}
 openingWeekendGrosses(first:1, filter:{boxOfficeAreaCodes:["XDOM"]}){edges{node{gross{total{amount currency}}}}}
 technicalSpecifications(filter:{versions:ALL_VERSIONS}){aspectRatios{items{displayableProperty{value{plainText}}}} soundMixes{items{displayableProperty{value{plainText}}}} colorations{items{displayableProperty{value{plainText}}}} cameras{items{displayableProperty{value{plainText}}}}}
 spokenLanguages{spokenLanguages{text}} countriesOfOrigin{countries{text}}
 keywords(first:12){edges{node{keyword{text{text}}}}}`;
const specs = {
  async load({ id }) {
    const { title: n } = await gql(head(SPECS), { id });
    const ts = n.technicalSpecifications || {};
    const list = (k) => (ts[k]?.items || []).map((i) => i.displayableProperty?.value?.plainText).filter(Boolean).slice(0, 4).join(", ");
    const box = [
      ["Presupuesto", "Budget", fmtMoney(n.budget?.budget || {})],
      ["Fin de semana de estreno (EE. UU.)", "Opening weekend (US)", fmtMoney(edges(n.openingWeekendGrosses)[0]?.gross?.total || {})],
      ["Recaudación en EE. UU.", "Domestic gross", fmtMoney(n.domesticGross?.total || {})],
      ["Recaudación mundial", "Worldwide gross", fmtMoney(n.worldwideGross?.total || {})],
      ["Relación de aspecto", "Aspect ratio", list("aspectRatios")],
      ["Sonido", "Sound mix", list("soundMixes")],
      ["Color", "Color", list("colorations")],
      ["Cámaras", "Cameras", list("cameras")],
      ["Idiomas", "Languages", (n.spokenLanguages?.spokenLanguages || []).map((l) => l.text).join(", ")],
      ["País de origen", "Country of origin", (n.countriesOfOrigin?.countries || []).map((l) => l.text).join(", ")],
    ].filter((r) => r[2]).map(([es, en, v]) => ({ es, en, v: cut(v, 120) }));
    return { name: nameOf(n), box, kw: edges(n.keywords).map((k) => k.keyword?.text?.text).filter(Boolean).slice(0, 12) };
  },
  view: (vm) => titled("Ficha técnica", "Specs", vm, [
    vm.box.length ? entryList(vm.box.map((r) => kv([r.es, r.en], r.v))) : empty(["Sin datos", "No data"]),
    vm.kw.length ? txt("Palabras clave", "h3", { textEn: "Keywords" }) : null,
    vm.kw.length ? hscroll(vm.kw.map((k) => ({ type: "Badge", text: k }))) : null,
  ]),
};

const news = {
  async load({ id }) {
    const { title: n } = await gql(head(`news(first:15, after:""){edges{node{id articleTitle{plainText} date source{homepage{label}}}}}`), { id });
    return { name: nameOf(n), items: edges(n.news).map((a) => ({ id: a.id, title: cut(a.articleTitle?.plainText, 140), src: a.source?.homepage?.label, date: a.date?.slice(0, 10) })).filter((a) => a.id && a.title) };
  },
  view: (vm, ctx) => titled("Noticias", "News", vm, vm.items.length
    ? [entryList(vm.items.map((a) => ({ title: a.title, subtitle: [a.src, a.date && fmtDate(a.date, langOf(ctx))].filter(Boolean).join(" · "), onTap: navTap("article", { id: a.id }) })))]
    : [empty(["Sin noticias", "No news"])]),
};

const lists = {
  async load({ id }) {
    const [{ title: n }, d] = await Promise.all([
      gql(head(), { id }),
      gql(`query($id: String!) { topListsForItem(itemId: $id, first: 20, topListType: ALL) { edges { node { id listType{id} name{originalText} author{username{text}} items(first:0){total} } } } }`, { id }),
    ]);
    return {
      name: nameOf(n),
      items: edges(d.topListsForItem).filter((l) => l.listType?.id === "TITLES" && l.name?.originalText)
        .map((l) => ({ id: l.id, name: cut(l.name.originalText, 100), by: l.author?.username?.text, total: l.items?.total })),
    };
  },
  view: (vm) => titled("Listas", "Lists", vm, vm.items.length
    ? [entryList(vm.items.map((l) => ({ title: l.name, subtitle: [l.by, l.total != null && `${l.total}`].filter(Boolean).join(" · "), onTap: navTap("list", { id: l.id }) })))]
    : [empty(["Sin listas", "No lists"])]),
};

// ---- episodes (season chips) ----
const slimEp = (e) => ({ n: e.number, title: cut(e.title, 80), rating: e.rating, air: e.airDate, min: e.runtimeMinutes, plot: cut(e.overview, 140) });
async function loadEpisodes({ id, season }) {
  const seasons = await seasonsOf(id);
  const cur = season && seasons.includes(String(season)) ? String(season) : seasons[0];
  const eps = cur ? await seasonEpisodes(id, cur) : [];
  return { id, seasons, season: cur, eps: eps.slice(0, 60).map(slimEp) };
}
const episodes = {
  load: loadEpisodes,
  view: (vm, ctx) => ({
    type: "Column", gap: 12, children: [
      vm.seasons.length > 1 ? chipsBar(vm.seasons.map((s) => ({ id: s, label: [`T${s}`, `S${s}`] })), vm.season, "titleSeason") : null,
      vm.eps.length ? entryList(vm.eps.map((e) => kv(`${e.n}. ${e.title || ""}`, [e.rating != null && `★ ${e.rating}`, e.air && fmtDate(e.air, langOf(ctx)), e.min && `${e.min}m`, e.plot].filter(Boolean).join(" · "))))
        : empty(["Sin episodios", "No episodes"]),
    ].filter(Boolean),
  }),
};

// ---- user list ----
const LIST = `query($id: ID!, $after: ID) { list(id: $id) { name{originalText} author{username{text}} items(first:50, after:$after) { total pageInfo{hasNextPage endCursor} edges{node{listItem{__typename ... on Title{id ignoreUseGetUserPreferredTitleTxt: titleText{text} releaseYear{startYear: year} primaryImage{url} ratingsSummary{aggregateRating} titleType{id canHaveEpisodes}}}}} } } }`;
async function listPage(id, after) {
  const { list: l } = await gql(LIST, { id, after: after || null });
  if (!l) throw kino.error("not_found", "list not found", { userMessage: "No encontramos esa lista." });
  const it = l.items || {};
  return {
    name: l.name?.originalText, by: l.author?.username?.text, total: it.total,
    items: edges(it).map((e) => e.listItem).filter((x) => x?.__typename === "Title").map(titleItem).filter(Boolean).map(slimTitle),
    next: it.pageInfo?.hasNextPage ? it.pageInfo.endCursor : undefined,
  };
}
const list = {
  load: async ({ id }) => ({ id, ...(await listPage(id)) }),
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const p = await listPage(id, vm.next);
    const { items, capped } = appendUnique(vm.items, p.items);
    const { next, ...rest } = vm;
    return { ...rest, items, ...(p.next && !capped ? { next: p.next } : {}) };
  },
  // shortcut: list name/author live in the vm but are not drawn (a root ListView has no header slot).
  view: (vm) => (vm.items.length
    ? titleGridView(vm.items.map(fat), { onEndReached: vm.next ? tap("more", { route: "list", params: { id: vm.id } }) : undefined, done: !vm.next })
    : empty(["Lista vacía", "Empty list"])),
};

export const tabs = [];
export const routes = {
  title: { load: loadTitle, view: viewTitle },
  titleTrivia: trivia, titleAwards: awards, titleReviews: reviews, titleParents: parents, titleSpecs: specs,
  titleEpisodes: episodes, titleNews: news, titleLists: lists, list,
};

const setPlaying = (ev, playing) => {
  const key = vmKey(ev.route.name, ev.route.params);
  const vm = ev.state?.vm?.[key];
  return vm ? { state: saveVm(ev.state, key, { ...vm, playing }, [key]) } : null;
};

export const events = {
  // Inline trailer: flag the current route's vm; view() swaps the picture for the video (or back).
  titlePlay: (ev) => setPlaying(ev, true),
  titleStop: (ev) => setPlaying(ev, false),
  // Season chip: reload the chosen season into the current route's own vm.
  titleSeason: async (ev) => {
    const r = ev.route;
    const key = vmKey(r.name, r.params);
    const vm = await loadEpisodes({ id: r.params.id, season: String(ev.arg ?? ev.value) });
    return { state: saveVm(ev.state, key, vm, [key]) };
  },
};
