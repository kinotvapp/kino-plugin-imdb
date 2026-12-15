// Title page ("ficha") and its sub-routes. load() does the network, view() is pure.
import { gql } from "../net.js";
import { titleItem, personItem, imageUrl, fmtRuntime, fmtVotes, fmtMoney, fmtDate, edges } from "../parse.js";
import { seasonsOf, seasonEpisodes } from "../catalog.js";
import { saveVm, vmKey, appendUnique } from "./state.js";
import { trailerRef } from "../video.js";
import { findInMyPlugins } from "../sources.js";
import { watchOptions } from "../watch.js";
import { slim, fat } from "./home.js";
import { navTap, tap, button, watchButton, titleRow, titleGridView, personRow, hero, chipsBar, linkGrid, textBlock, empty } from "./ui.js";
import { cut, moreNote, factCard, quoteCard, awardGroups, reviewCard, newsCard, severityRow, ratingBars, kvRows, sectionTitle, shortImg, fullImg } from "./blocks.js";

const txt = (text, style, extra) => ({ type: "Text", text: String(text), ...(style ? { style } : {}), ...extra });
const hscroll = (children) => ({ type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 8, children }] });
const badge = (es, en) => ({ type: "Badge", text: es, textEn: en });
const langOf = (ctx) => (ctx?.lang === "en" ? "en" : "es");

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
  const peopleP = gql(PEOPLE, { id }).catch(() => ({})); // cast and similar are optional
  // Optional: a failure or a slow answer (> WATCH_WAIT_MS) leaves the page without the section.
  const watchP = Promise.race([watchOptions(id, { timeoutMs: 9000 }), kino.sleep(WATCH_WAIT_MS).then(() => null)]).catch(() => null);
  const core = await gql(CORE, { id });
  const n = core.title;
  if (!n) throw kino.error("not_found", "title not found", { userMessage: "No encontramos ese título en IMDb." });
  const base = titleItem(n) || { id, title: id, kind: "movie" };
  // Other plugins of the person that have this title; needs the title text, so it runs alongside the people query.
  const [people, mine, watch] = await Promise.all([peopleP, findInMyPlugins({ title: base.title, originalTitle: n.originalTitleText?.text, year: base.year, kind: base.kind }), watchP]);
  const p = people.title || {};
  const cast = (p.cast?.[0]?.credits || []).map((c) => personItem(c.name)).filter(Boolean).map(({ id: i, name, image }) => ({ id: i, name, image }));
  const castIds = new Set(cast.map((c) => c.id));
  // Groups come localized; the first group that is not the cast is direction (or creators for series).
  const crew = (p.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name.id)) || [];
  const wide = edges(n.images).find((i) => i.width > i.height);
  const wg = watchGroups(watch);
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
    ...(mine.length ? { mine } : {}),
    ...(wg.length ? { watch: wg } : {}),
  };
}

// IMDb names the categories in English whatever the language; known ones get both labels, others show as they come.
const WATCH_CATS = { STREAMING: ["Streaming", "Streaming"], "RENT/BUY": ["Alquilar o comprar", "Rent or buy"], RENT: ["Alquilar", "Rent"], BUY: ["Comprar", "Buy"], FREE: ["Gratis", "Free"], "IN THEATERS": ["En cines", "In theaters"] };
const WATCH_WAIT_MS = 2500;
const WATCH_MAX = 18; // options kept in the vm
function watchGroups(list) {
  const groups = [];
  for (const o of (list || []).slice(0, WATCH_MAX)) {
    let g = groups.find((x) => x.cat === o.category);
    if (!g) groups.push(g = { cat: o.category, opts: [] });
    g.opts.push({ p: o.provider, ...(/^https:\/\//.test(o.url || "") && o.url.length <= 2048 ? { u: o.url } : {}), ...(o.logo ? { l: shortImg(o.logo) } : {}), ...(o.price ? { $: o.price } : {}) });
  }
  return groups;
}
const watchSection = (groups) => ({
  type: "Column", gap: 8, children: [
    { type: "Text", text: "Dónde verlo", textEn: "Where to watch", style: "h3" },
    ...groups.flatMap((g, gi) => {
      const label = WATCH_CATS[g.cat] || [g.cat, g.cat];
      return [
        { type: "Text", text: label[0], textEn: label[1], style: "label", color: "muted", key: "wl" + gi },
        { type: "Row", wrap: true, gap: 8, key: "wg" + gi, children: g.opts.map((o, i) => ({
          type: "Card", variant: "outlined", key: `wo${gi}-${i}`, gap: 4, ...(o.u ? { onTap: { go: { url: { href: o.u, title: o.p } } } } : {}), children: [
            ...(o.l ? [{ type: "CircleAvatar", radius: 16, image: fullImg(o.l), text: o.p.slice(0, 2).toUpperCase(), labelText: o.p }] : []),
            { type: "Text", text: o.p, style: "h5", maxLines: 1 },
            ...(o.$ ? [{ type: "Text", text: o.$, style: "caption", color: "muted", maxLines: 1 }] : []),
          ],
        })) },
      ];
    }),
  ],
});

const iconUrl = (repo) => `https://raw.githubusercontent.com/${repo}/HEAD/icon.png`;
// Only titleCard supports `origin` (protocol.en.md "All of an author's plugins"; go.play has none): one card per plugin, its icon as the poster.
const mineSection = (mine) => ({
  type: "Column", gap: 8, children: [
    { type: "Text", text: "Disponible en tus plugins", textEn: "Available in your plugins", style: "h3" },
    hscroll(mine.map((m, i) => ({
      type: "Column", gap: 4, key: "mine" + i, children: [
        { type: "titleCard", size: "small", item: { ...m.item, poster: iconUrl(m.repo), origin: m.repo } },
        { type: "Text", text: m.name, style: "caption", maxLines: 1 },
      ],
    }))),
  ],
});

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
    { title: ["Frases", "Quotes"], onTap: to("titleQuotes") },
    { title: ["Errores", "Goofs"], onTap: to("titleGoofs") },
    { title: ["Banda sonora", "Soundtrack"], onTap: to("titleSoundtracks") },
    { title: ["Reparto y equipo", "Full cast and crew"], onTap: to("titleCast") },
    { title: ["Estrenos por país", "Release dates"], onTap: to("titleReleases") },
    { title: ["Títulos en otros países", "Also known as"], onTap: to("titleAkas") },
    { title: ["Locaciones", "Filming locations"], onTap: to("titleLocations") },
    { title: ["Lemas", "Taglines"], onTap: to("titleTaglines") },
    { title: ["Sinopsis completa", "Full synopsis"], onTap: to("titleSynopsis") },
    { title: ["Conexiones", "Connections"], onTap: to("titleConnections") },
    { title: ["Versiones alternativas", "Alternate versions"], onTap: to("titleVersions") },
    { title: ["Créditos curiosos", "Crazy credits"], onTap: to("titleCrazyCredits") },
    { title: ["Preguntas frecuentes", "FAQ"], onTap: to("titleFaq") },
  ].filter(Boolean);
  const actions = [
    { ...button(["Ver en mis plugins", "Find in my plugins"], { go: { titleByIds: { imdb: id, kind: vm.kind === "series" ? "series" : "movie", title: vm.title, ...(vm.year ? { year: vm.year } : {}) } } }), icon: "search" },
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
      vm.mine?.length ? mineSection(vm.mine) : null,
      vm.watch?.length ? watchSection(vm.watch) : null,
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

const wrapRow = (children, span = { compact: 12, expanded: 4 }) => ({ type: "Row", wrap: true, gap: 12, children: children.map((c) => ({ ...c, span })) });

const trivia = {
  async load({ id }) {
    const { title: n } = await gql(head(`trivia(first:40, after:""){total edges{node{isSpoiler text{plainText}}}}`), { id });
    return { name: nameOf(n), total: n.trivia?.total || 0, items: edges(n.trivia).filter((t) => !t.isSpoiler).map((t) => cut(t.text?.plainText, 400)).slice(0, 18) };
  },
  view: (vm) => titled("Curiosidades", "Trivia", vm, vm.items.length ? [...vm.items.map((t, i) => factCard(t, "tt" + i)), moreNote(vm.items.length, vm.total)] : [empty(["Sin curiosidades", "No trivia"])]),
};

const awards = {
  async load({ id }) {
    const { title: n } = await gql(head(`awardNominations(first:60){total edges{node{isWinner award{text event{text} category{text} year}}}}`), { id });
    const items = edges(n.awardNominations).map((a) => ({ ev: cut(a.award?.event?.text || a.award?.text, 60), y: a.award?.year || 0, cat: cut(a.award?.category?.text, 100), win: !!a.isWinner }))
      .sort((a, b) => b.win - a.win || b.y - a.y).slice(0, 40);
    return { name: nameOf(n), total: n.awardNominations?.total || items.length, items };
  },
  view: (vm) => titled("Premios", "Awards", vm, vm.items.length ? [awardGroups(vm.items, { key: "ta" }), moreNote(vm.items.length, vm.total)] : [empty(["Sin premios", "No awards"])]),
};

const REVIEWS = `ratingsSummary{aggregateRating voteCount} aggregateRatingsBreakdown{histogram{histogramValues{rating voteCount}}}
 reviews(first:8, sort:{by:HELPFULNESS_SCORE, order:DESC}, after:""){total edges{node{author{username{text}} authorRating summary{originalText} text{originalText{plainText}} submissionDate spoiler}}}`;
const CRITICS = `metacritic{metascore{score reviewCount} reviews(first:4){edges{node{quote{value} reviewer site score}}}}`;
const reviews = {
  async load({ id }) {
    const { title: n } = await gql(head(REVIEWS + CRITICS), { id });
    const hist = Object.fromEntries((n.aggregateRatingsBreakdown?.histogram?.histogramValues || []).map((h) => [h.rating, h.voteCount || 0]));
    const bars = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((r) => hist[r] || 0);
    return {
      name: nameOf(n), total: n.reviews?.total || 0, rating: n.ratingsSummary?.aggregateRating, votes: fmtVotes(n.ratingsSummary?.voteCount),
      ...(bars.some(Boolean) ? { bars } : {}), meta: n.metacritic?.metascore?.score, metaCount: n.metacritic?.metascore?.reviewCount,
      users: edges(n.reviews).filter((r) => !r.spoiler).slice(0, 6).map((r) => ({
        by: r.author?.username?.text, rating: r.authorRating, head: cut(r.summary?.originalText, 100), body: cut(r.text?.originalText?.plainText, 380), date: r.submissionDate,
      })),
      critics: edges(n.metacritic?.reviews).map((r) => ({ site: r.site || r.reviewer, score: r.score, quote: cut(r.quote?.value, 200) })).filter((c) => c.quote),
    };
  },
  view: (vm, ctx) => titled("Reseñas", "Reviews", vm, [
    vm.rating != null ? { type: "Row", gap: 12, crossAxisAlignment: "center", children: [
      txt(`★ ${vm.rating}`, "h1"), ...(vm.votes ? [txt(`${vm.votes}`, "caption", { textEn: `${vm.votes} votes`, text: `${vm.votes} votos` })] : []),
      ...(vm.meta != null ? [{ type: "Badge", text: `Metascore ${vm.meta}${vm.metaCount ? ` · ${vm.metaCount}` : ""}`, color: "secondary" }] : []),
    ] } : null,
    vm.bars ? ratingBars(vm.bars, { key: "rb" }) : null,
    vm.critics.length ? sectionTitle(["Crítica", "Critics"]) : null,
    ...vm.critics.map((c, i) => ({ type: "Card", variant: "outlined", key: "cr" + i, gap: 8, children: [
      { type: "Row", gap: 8, children: [...(c.score != null ? [{ type: "Badge", text: String(c.score), color: "secondary" }] : []), txt(c.site || "", "h5", { flex: 1 })] },
      txt(c.quote),
    ] })),
    vm.users.length ? sectionTitle(["Reseñas de usuarios", "User reviews"]) : null,
    ...vm.users.map((u, i) => reviewCard(u, langOf(ctx), "ur" + i)),
    moreNote(vm.users.length, vm.total),
  ]),
};

const PARENTS = `certificate{rating ratingReason}
 parentsGuide{categories{category{id text} severity{id text} totalSeverityVotes} guideItems(first:80){edges{node{isSpoiler category{id} text{plainText}}}}}`;
const parents = {
  async load({ id }) {
    const { title: n } = await gql(head(PARENTS), { id });
    const pg = n.parentsGuide || {};
    const items = {};
    for (const g of edges(pg.guideItems)) {
      if (g.isSpoiler || !g.text?.plainText) continue;
      (items[g.category?.id] ||= []).length < 3 && items[g.category?.id].push(cut(g.text.plainText, 220));
    }
    return {
      name: nameOf(n), cert: n.certificate?.rating, reason: n.certificate?.ratingReason,
      cats: (pg.categories || []).filter((c) => c.category?.text).map((c) => ({ cat: c.category.text, sev: c.severity?.id, st: c.severity?.text, n: c.totalSeverityVotes || 0, items: items[c.category.id] || [] })),
    };
  },
  view: (vm) => titled("Guía para padres", "Parents guide", vm, [
    vm.cert ? { type: "Row", gap: 8, crossAxisAlignment: "center", children: [{ type: "Badge", text: vm.cert, color: "primary" }, ...(vm.reason ? [txt(cut(vm.reason, 200), undefined, { flex: 1 })] : [])] } : null,
    ...(vm.cats.length ? vm.cats.map((c, i) => severityRow(c, "pg" + i)) : [empty(["Sin guía para padres", "No parents guide"])]),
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
    const row = ([es, en, v]) => v && { k: [es, en], v: cut(v, 120) };
    const box = [
      ["Presupuesto", "Budget", fmtMoney(n.budget?.budget || {})],
      ["Fin de semana de estreno (EE. UU.)", "Opening weekend (US)", fmtMoney(edges(n.openingWeekendGrosses)[0]?.gross?.total || {})],
      ["Recaudación en EE. UU.", "Domestic gross", fmtMoney(n.domesticGross?.total || {})],
      ["Recaudación mundial", "Worldwide gross", fmtMoney(n.worldwideGross?.total || {})],
    ].map(row).filter(Boolean);
    const tech = [
      ["Relación de aspecto", "Aspect ratio", list("aspectRatios")],
      ["Sonido", "Sound mix", list("soundMixes")],
      ["Color", "Color", list("colorations")],
      ["Cámaras", "Cameras", list("cameras")],
      ["Idiomas", "Languages", (n.spokenLanguages?.spokenLanguages || []).map((l) => l.text).join(", ")],
      ["País de origen", "Country of origin", (n.countriesOfOrigin?.countries || []).map((l) => l.text).join(", ")],
    ].map(row).filter(Boolean);
    return { name: nameOf(n), box, tech, kw: edges(n.keywords).map((k) => k.keyword?.text?.text).filter(Boolean).slice(0, 12) };
  },
  view: (vm) => titled("Ficha técnica", "Specs", vm, [
    vm.box.length ? sectionTitle(["Taquilla", "Box office"]) : null,
    vm.box.length ? kvRows(vm.box, { key: "box" }) : null,
    vm.tech.length ? sectionTitle(["Ficha técnica", "Technical specs"]) : null,
    vm.tech.length ? kvRows(vm.tech, { key: "tech" }) : null,
    !vm.box.length && !vm.tech.length ? empty(["Sin datos", "No data"]) : null,
    vm.kw.length ? sectionTitle(["Palabras clave", "Keywords"]) : null,
    vm.kw.length ? hscroll(vm.kw.map((k) => ({ type: "Badge", text: k }))) : null,
  ]),
};

const news = {
  async load({ id }) {
    const { title: n } = await gql(head(`news(first:12, after:""){edges{node{id articleTitle{plainText} date source{homepage{label}} image{url}}}}`), { id });
    return { name: nameOf(n), items: edges(n.news).map((a) => ({ id: a.id, t: cut(a.articleTitle?.plainText, 140), s: a.source?.homepage?.label, d: a.date?.slice(0, 10), ...(a.image?.url ? { img: shortImg(imageUrl(a.image.url, 480)) } : {}) })).filter((a) => a.id && a.t) };
  },
  view: (vm, ctx) => titled("Noticias", "News", vm, vm.items.length ? [wrapRow(vm.items.map((a, i) => newsCard(a, langOf(ctx), "tn" + i)))] : [empty(["Sin noticias", "No news"])]),
};

const lists = {
  async load({ id }) {
    const [{ title: n }, d] = await Promise.all([
      gql(head(), { id }),
      gql(`query($id: String!) { topListsForItem(itemId: $id, first: 12, topListType: ALL) { edges { node { id listType{id} name{originalText} author{username{text}} items(first:3){total edges{node{listItem{__typename ... on Title{primaryImage{url}}}}}}} } } }`, { id }),
    ]);
    return {
      name: nameOf(n),
      items: edges(d.topListsForItem).filter((l) => l.listType?.id === "TITLES" && l.name?.originalText)
        .map((l) => ({ id: l.id, name: cut(l.name.originalText, 100), by: l.author?.username?.text, total: l.items?.total, imgs: edges(l.items).map((e) => e.listItem?.primaryImage?.url).filter(Boolean).map((u) => shortImg(imageUrl(u, 300))).slice(0, 3) })),
    };
  },
  view: (vm) => titled("Listas", "Lists", vm, vm.items.length
    ? [wrapRow(vm.items.map((l, i) => ({
      type: "Card", variant: "outlined", key: "tl" + i, gap: 8, onTap: navTap("list", { id: l.id }), children: [
        ...(l.imgs?.length ? [{ type: "Row", gap: 4, children: l.imgs.map((u) => ({ type: "Image", url: fullImg(u), aspect: "2:3", fit: "cover", flex: 1, alt: l.name })) }] : []),
        txt(l.name, "h5", { maxLines: 2 }),
        txt([l.by, l.total != null && `${l.total}`].filter(Boolean).join(" · "), "caption", { color: "muted" }),
      ],
    })))]
    : [empty(["Sin listas", "No lists"])]),
};

const quotes = {
  async load({ id }) {
    const { title: n } = await gql(head(`quotes(first:16){total edges{node{isSpoiler lines{characters{character} text}}}}`), { id });
    return { name: nameOf(n), total: n.quotes?.total || 0, items: edges(n.quotes).filter((q) => !q.isSpoiler).slice(0, 8).map((q) => (q.lines || []).slice(0, 4).map((l) => ({ c: cut(l.characters?.[0]?.character, 40), t: cut(l.text, 280) })).filter((l) => l.t)).filter((q) => q.length) };
  },
  view: (vm) => titled("Frases", "Quotes", vm, vm.items.length ? [...vm.items.map((q, i) => quoteCard(q, "tq" + i)), moreNote(vm.items.length, vm.total)] : [empty(["Sin frases", "No quotes"])]),
};

const goofs = {
  async load({ id }) {
    const { title: n } = await gql(head(`goofs(first:20){total edges{node{isSpoiler category{text} text{plainText}}}}`), { id });
    return { name: nameOf(n), total: n.goofs?.total || 0, items: edges(n.goofs).filter((g) => !g.isSpoiler && g.text?.plainText).slice(0, 12).map((g) => ({ cat: cut(g.category?.text, 60), t: cut(g.text.plainText, 320) })) };
  },
  view: (vm) => titled("Errores", "Goofs", vm, vm.items.length ? vm.items.map((g, i) => ({
    type: "Card", variant: "outlined", key: "tg" + i, gap: 8, children: [...(g.cat ? [{ type: "Badge", text: g.cat }] : []), { type: "Text", text: g.t }],
  })).concat(moreNote(vm.items.length, vm.total) || []) : [empty(["Sin errores", "No goofs"])]),
};

const soundtracks = {
  async load({ id }) {
    const { title: n } = await gql(head(`soundtrack(first:24){edges{node{text comments{plainText}}}}`), { id });
    return { name: nameOf(n), items: edges(n.soundtrack).filter((s) => s.text).slice(0, 20).map((s) => ({ t: cut(s.text, 100), by: cut((s.comments || []).map((c) => c.plainText).filter(Boolean).join(" · "), 220) })) };
  },
  view: (vm) => titled("Banda sonora", "Soundtrack", vm, vm.items.length ? vm.items.map((s, i) => ({
    type: "Card", variant: "outlined", key: "ts" + i, gap: 4, children: [{ type: "Text", text: s.t, style: "h5", maxLines: 2 }, ...(s.by ? [{ type: "Text", text: s.by, style: "caption", color: "muted" }] : [])],
  })) : [empty(["Sin banda sonora", "No soundtrack"])]),
};

// ---- episodes (season chips): still, number, title, rating and air date ----
const EP_MAX = 26; // ~8 nodes and ~330 B per card: stays under the 600-node and 12 KB caps
const slimEp = (e) => ({ n: e.number, title: cut(e.title, 70), rating: e.rating, air: e.airDate, min: e.runtimeMinutes, plot: cut(e.overview, 100), still: e.still && shortImg(e.still) });
async function loadEpisodes({ id, season }) {
  const seasons = await seasonsOf(id);
  const cur = season && seasons.includes(String(season)) ? String(season) : seasons[0];
  const eps = cur ? await seasonEpisodes(id, cur) : [];
  return { id, seasons, season: cur, total: eps.length, eps: eps.slice(0, EP_MAX).map(slimEp) };
}
const episodes = {
  load: loadEpisodes,
  view: (vm, ctx) => ({
    type: "Column", gap: 12, children: [
      vm.seasons.length > 1 ? chipsBar(vm.seasons.map((s) => ({ id: s, label: [`T${s}`, `S${s}`] })), vm.season, "titleSeason") : null,
      vm.eps.length ? wrapRow(vm.eps.map((e) => ({
        type: "Card", variant: "outlined", flush: true, key: "ep" + e.n, children: [
          ...(e.still ? [{ type: "Image", url: fullImg(e.still), aspect: "16:9", fit: "cover", alt: e.title || `${e.n}` }] : []),
          { type: "Column", padding: 12, gap: 4, children: [
            { type: "Row", gap: 8, crossAxisAlignment: "center", children: [
              txt(`${e.n}. ${e.title || ""}`, "h5", { flex: 1, maxLines: 2 }),
              ...(e.rating != null ? [{ type: "Badge", text: `★ ${e.rating}`, color: "primary" }] : []),
            ] },
            ...(e.air || e.min ? [txt([e.air && fmtDate(e.air, langOf(ctx)), e.min && `${e.min}m`].filter(Boolean).join(" · "), "caption", { color: "muted" })] : []),
            ...(e.plot ? [txt(e.plot, undefined, { maxLines: 3 })] : []),
          ] },
        ],
      })), { compact: 12, medium: 6, expanded: 4 }) : empty(["Sin episodios", "No episodes"]),
      ...(vm.total > vm.eps.length ? [txt(`${vm.eps.length} de ${vm.total}`, "caption", { textEn: `${vm.eps.length} of ${vm.total}`, color: "muted" })] : []),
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
  titleEpisodes: episodes, titleNews: news, titleLists: lists, titleQuotes: quotes, titleGoofs: goofs, titleSoundtracks: soundtracks, list,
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
