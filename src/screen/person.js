// Person page (route "person") and its sub-routes: bio, filmography (by role), awards, trivia, news.
import { op, gql } from "../net.js";
import { saveVm, vmKey } from "./state.js";
import { slim, fat } from "./home.js";
import { chipsBar, titleCardNode } from "./ui.js";
import { str, cut, moreNote, kvRows, factCard, quoteCard, awardGroups, newsCard, paragraphs, sectionTitle, shortImg, fullImg } from "./blocks.js";
import { titleItem, imageUrl, fmtDate, edges } from "../parse.js";
import { navTap, button, titleRow, linkGrid, hero, empty } from "./ui.js";

export const tabs = [];
export const events = {};

const lang = (ctx) => (ctx?.lang === "en" ? "en" : "es");
const col = (children) => ({ type: "Column", gap: 16, children });

const CREDITS = `query($id:ID!,$n:Int!){ name(id:$id){ credits(first:$n, filter:{excludeCategories:["self","thanks","archive_footage"]}){
  edges{ node{ category{id text} title{ id ignoreUseGetUserPreferredTitleTxt: titleText{text} releaseYear{startYear: year} titleType{id canHaveEpisodes} ratingsSummary{aggregateRating} } } } } } }`;

async function load(id) {
  const [ov, aw] = await Promise.all([
    op("NameOverviewQuery", { nConst: id, limit: 3, professionsLimit: 5, knownForLimit: 8, isRedux: true }),
    op("NameAwardsSummaryQuery", { nconst: id }).catch(() => null),
  ]);
  const n = ov?.name;
  if (!n) throw kino.error("not_found", "name " + id, { userMessage: "No se encontró a esta persona." });
  const img = n.primaryImage?.url;
  const known = edges(n.knownFor).map((e) => titleItem(e.title)).filter(Boolean);
  return {
    id, name: n.nameText?.text, image: img && imageUrl(img, 600),
    profs: (n.professions || []).map((p) => p?.profession?.text).filter(Boolean),
    born: n.birthDate?.date ? { date: n.birthDate.date, place: n.birthLocation?.text || "" } : null,
    died: n.deathDate?.date ? { date: n.deathDate.date, place: n.deathLocation?.text || "" } : null,
    wins: aw?.name?.totalWins?.total || 0, noms: aw?.name?.totalNominations?.total || 0,
    known,
  };
}

const sub = (es, en, route, id) => ({ title: [es, en], onTap: navTap(route, { id }) });

function view(vm, ctx) {
  const l = lang(ctx);
  const facts = [];
  if (vm.born) facts.push((l === "en" ? "Born " : "Nació ") + fmtDate(vm.born.date, l) + (vm.born.place ? " · " + vm.born.place : ""));
  if (vm.died) facts.push((l === "en" ? "Died " : "Murió ") + fmtDate(vm.died.date, l) + (vm.died.place ? " · " + vm.died.place : ""));
  if (vm.wins || vm.noms) facts.push(l === "en" ? `${vm.wins} wins · ${vm.noms} nominations` : `${vm.wins} premios · ${vm.noms} nominaciones`);
  const gallery = button(["Galería", "Gallery"], navTap("gallery", { kind: "name", id: vm.id }), { primary: true });
  const videos = button(["Videos", "Videos"], navTap("videos", { kind: "name", id: vm.id }));
  return col([
    hero(ctx, { image: vm.image, title: vm.name, subtitle: vm.profs.join(", "), text: facts.join("\n"), chips: vm.profs.slice(0, 3), buttons: [gallery, videos] }),
    ...(vm.known.length ? [titleRow(["Conocido por", "Known for"], vm.known)] : []),
    linkGrid([
      sub("Biografía", "Biography", "personBio", vm.id), sub("Filmografía", "Filmography", "personFilmography", vm.id),
      sub("Premios", "Awards", "personAwards", vm.id), sub("Curiosidades", "Trivia", "personTrivia", vm.id), sub("Noticias", "News", "personNews", vm.id),
      sub("Frases", "Quotes", "personQuotes", vm.id), sub("Salarios", "Salaries", "personSalaries", vm.id),
      sub("Familia", "Family", "personFamily", vm.id), sub("Otros trabajos", "Other works", "personOtherWorks", vm.id),
    ]),
  ]);
}

// ---- filmography: chips per role, poster grid of the chosen role (newest first) ----
const GROUPS = `query($id:ID!){name(id:$id){creditGroupings(first:12){edges{node{grouping{groupingId text}}}}}}`;
const CREDITS_BY = `query($id:ID!,$g:ID!,$n:Int!){name(id:$id){creditsV2(first:$n, filter:{creditLevelFilter:{groupings:[$g]}}){total edges{node{
  title{id ignoreUseGetUserPreferredTitleTxt:titleText{text} releaseYear{startYear: year} releaseDate{year month day} primaryImage{url} titleType{id canHaveEpisodes}}
  creditedRoles(first:1){edges{node{characters(first:1){edges{node{name}}}}}} }}}}}`;
const PER_ROLE = 45; // 3 nodes per credit: 45 stays far from the 600-node cap, and the vm near 6 KB

// today = YYYYMMDD. Pure, so the sort and the "upcoming" flag are testable.
export function creditItems(nodes, today) {
  const y = Math.floor(today / 10000);
  const seen = new Set();
  const items = [];
  for (const e of nodes) {
    const it = titleItem(e.title);
    if (!it || seen.has(it.id)) continue;
    seen.add(it.id);
    const r = e.title.releaseDate;
    const yr = r?.year || it.year || 0;
    // `when` only sorts (year-only dates count as the year's end); "upcoming" needs a real date, or a year after this one.
    const when = r?.year ? r.year * 10000 + (r.month || 12) * 100 + (r.day || 31) : yr ? yr * 10000 + 1231 : 0;
    const up = r?.year && r.month && r.day ? when > today : r?.year && r.month ? r.year * 100 + r.month > Math.floor(today / 100) : yr > y;
    const ch = edges(edges(e.creditedRoles)[0]?.characters)[0]?.name;
    items.push({ w: when, ...slim(it), ...(ch ? { c: cut(ch, 40) } : {}), ...(up ? { up: 1 } : {}) });
  }
  // Newest first, undated last (IMDb's own order is not strictly by date).
  return items.sort((a, b) => b.w - a.w).map(({ w, ...i }) => i);
}

async function roleCredits(id, g) {
  const d = await gql(CREDITS_BY, { id, g, n: PER_ROLE });
  const c = d?.name?.creditsV2;
  const now = new Date();
  const items = creditItems(edges(c), now.getUTCFullYear() * 10000 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate());
  return { total: c?.total || items.length, items };
}

async function loadFilmography({ id }) {
  const d = await gql(GROUPS, { id });
  const groups = edges(d?.name?.creditGroupings).map((n) => ({ id: n.grouping?.groupingId, text: n.grouping?.text })).filter((g) => g.id && g.text);
  const sel = groups[0]?.id;
  return { id, groups, sel, ...(sel ? await roleCredits(id, sel) : { total: 0, items: [] }) };
}

function viewFilmography(vm, ctx) {
  if (!vm.groups.length) return empty(["Sin créditos", "No credits"]);
  const cell = (it) => ({
    type: "Column", key: "fc-" + it.id, gap: 4, span: { compact: 4, medium: 3, expanded: 2 }, children: [
      titleCardNode(fat(it), "small", "fl"),
      ...(it.up ? [{ type: "Badge", text: "Próximo", textEn: "Upcoming", color: "warning" }] : []),
      ...(it.c ? [{ type: "Text", text: it.c, style: "caption", color: "muted", maxLines: 2 }] : []),
    ],
  });
  return col([
    chipsBar(vm.groups.map((g) => ({ id: g.id, label: g.text })), vm.sel, "personRole"),
    vm.items.length ? { type: "Row", wrap: true, gap: 12, children: vm.items.map(cell) } : empty(["Sin créditos", "No credits"]),
    ...(vm.total > vm.items.length ? [{ type: "Text", text: `${vm.items.length} de ${vm.total}`, textEn: `${vm.items.length} of ${vm.total}`, style: "caption", color: "muted" }] : []),
  ]);
}

// ---- biography ----
const BIO = `query($id:ID!){name(id:$id){nameText{text} primaryImage{url} bio{text{plainText}} birthName{text} height{displayableProperty{value{plainText}}} nickNames{text}
  birthDate{date} birthLocation{text} deathDate{date} deathLocation{text}
  spouses{spouse{asMarkdown{plainText}} current timeRange{displayableProperty{value{plainText}}}}
  children: relations(first:8, filter:{relationshipTypes:[CHILDREN]}){edges{node{relationName{name{nameText{text}}}}}}
  trademarks(first:6){edges{node{text{plainText}}}} quotes(first:4){edges{node{text{plainText}}}}}}`;

async function loadBio({ id }) {
  const n = (await gql(BIO, { id }))?.name;
  if (!n) throw kino.error("not_found", "name " + id, { userMessage: "No se encontró a esta persona." });
  return {
    id, name: n.nameText?.text, image: n.primaryImage?.url ? shortImg(imageUrl(n.primaryImage.url, 300)) : undefined,
    bio: cut(n.bio?.text?.plainText, 4000), birthName: n.birthName?.text || "", height: n.height?.displayableProperty?.value?.plainText || "",
    akas: (n.nickNames || []).map((a) => a?.text).filter(Boolean).slice(0, 5),
    born: n.birthDate?.date ? { d: n.birthDate.date, p: n.birthLocation?.text || "" } : undefined,
    died: n.deathDate?.date ? { d: n.deathDate.date, p: n.deathLocation?.text || "" } : undefined,
    spouses: (n.spouses || []).filter((s) => s.spouse?.asMarkdown?.plainText).map((s) => { const y = s.timeRange?.displayableProperty?.value?.plainText; const nm = s.spouse?.asMarkdown?.plainText; return y ? `${nm} (${y})` : nm; }).filter(Boolean).slice(0, 5),
    kids: edges(n.children).map((e) => e.relationName?.name?.nameText?.text).filter(Boolean).slice(0, 8),
    marks: edges(n.trademarks).map((t) => cut(t.text?.plainText, 200)).filter(Boolean),
    quotes: edges(n.quotes).map((t) => cut(t.text?.plainText, 450)).filter(Boolean),
  };
}
function viewBio(vm, ctx) {
  const l = lang(ctx);
  const place = (x) => fmtDate(x.d, l) + (x.p ? " · " + x.p : "");
  const facts = [
    vm.born && { k: ["Nacimiento", "Born"], v: place(vm.born) },
    vm.died && { k: ["Fallecimiento", "Died"], v: place(vm.died) },
    { k: ["Nombre de nacimiento", "Birth name"], v: vm.birthName },
    { k: ["Estatura", "Height"], v: vm.height },
    { k: ["Apodos", "Nicknames"], v: vm.akas.join(", ") },
    { k: ["Pareja", "Spouses"], v: vm.spouses.join("\n") },
    { k: ["Hijos", "Children"], v: vm.kids.join(", ") },
  ].filter((f) => f && f.v);
  const paras = paragraphs(vm.bio);
  if (!facts.length && !paras.length && !vm.marks.length && !vm.quotes.length) return empty(["Sin biografía", "No biography"]);
  return col([
    { type: "Row", gap: 16, crossAxisAlignment: "center", children: [
      { type: "CircleAvatar", radius: 40, ...(vm.image ? { image: fullImg(vm.image) } : {}), text: str(vm.name).slice(0, 2).toUpperCase(), labelText: str(vm.name) },
      { type: "Text", text: str(vm.name), style: "h2", flex: 1 },
    ] },
    ...(facts.length ? [kvRows(facts, { key: "bio-facts" })] : []),
    ...(paras.length ? [sectionTitle(["Biografía", "Biography"]), ...paras.map((p) => ({ type: "Text", text: p }))] : []),
    ...(vm.marks.length ? [sectionTitle(["Rasgos distintivos", "Trademarks"]), ...vm.marks.map((m, i) => factCard(m, "bio-m" + i))] : []),
    ...(vm.quotes.length ? [sectionTitle(["Frases", "Quotes"]), ...vm.quotes.map((q, i) => factCard(q, "bio-q" + i))] : []),
  ]);
}

// ---- awards, trivia, news ----
async function loadAwards({ id }) {
  const d = await op("NameAwardsQuery", { nConst: id, limit: 60, after: "" });
  const items = edges(d?.name?.awardNominations).map((n) => {
    const ent = n.awardedEntities || {};
    const t = (ent.awardTitles || ent.secondaryAwardTitles || [])[0]?.title;
    return {
      ev: cut(n.award?.eventEdition?.event?.text || n.award?.awardName, 60), y: n.award?.eventEdition?.year || 0,
      cat: cut(n.category?.text, 100), win: !!n.isWinner, tid: t?.id, t: cut(t?.ignoreUseGetUserPreferredTitleTxt?.text, 80),
    };
  }).sort((a, b) => b.win - a.win || b.y - a.y).slice(0, 40);
  return { id, total: d?.name?.awardNominations?.total || items.length, items };
}
const viewAwards = (vm, ctx) => (!vm.items.length ? empty(["Sin premios", "No awards"]) : col([awardGroups(vm.items, { key: "pa" }), moreNote(vm.items.length, vm.total)].filter(Boolean)));

async function loadTrivia({ id }) {
  const d = await op("NameTriviaQuery", { id, limit: 30, after: "" });
  return { id, total: d?.name?.trivia?.total || 0, items: edges(d?.name?.trivia).map((n) => cut(n.text?.plainText, 450)).filter(Boolean).slice(0, 20) };
}
const viewTrivia = (vm) => (vm.items.length ? col([...vm.items.map((t, i) => factCard(t, "pt" + i)), moreNote(vm.items.length, vm.total)].filter(Boolean)) : empty(["Sin curiosidades", "No trivia"]));

const NEWS = `query($id:ID!){name(id:$id){news(first:12){edges{node{id articleTitle{plainText} date byline source{homepage{label}} image{url}}}}}}`;
async function loadNews({ id }) {
  const d = await gql(NEWS, { id });
  return { id, items: edges(d?.name?.news).map((n) => ({ id: n.id, t: cut(n.articleTitle?.plainText, 160), s: n.source?.homepage?.label || n.byline || "", d: str(n.date).slice(0, 10), ...(n.image?.url ? { img: shortImg(imageUrl(n.image.url, 480)) } : {}) })).filter((n) => n.id && n.t) };
}
const viewNews = (vm, ctx) => (!vm.items.length ? empty(["Sin noticias", "No news"])
  : { type: "Row", wrap: true, gap: 12, children: vm.items.map((n, i) => ({ ...newsCard(n, lang(ctx), "pn" + i), span: { compact: 12, expanded: 4 } })) });

export const routes = {
  person: { load: ({ id }) => load(id), view },
  personBio: { load: loadBio, view: viewBio },
  personFilmography: { load: loadFilmography, view: viewFilmography },
  personAwards: { load: loadAwards, view: viewAwards },
  personTrivia: { load: loadTrivia, view: viewTrivia },
  personNews: { load: loadNews, view: viewNews },
};

Object.assign(events, {
  // Role chip: load that role's credits into the current route's own vm.
  async personRole(ev) {
    const r = ev.route;
    const key = vmKey(r.name, r.params);
    const vm = ev.state?.vm?.[key];
    const g = String(ev.arg ?? ev.value ?? "");
    if (!vm || !vm.groups.some((x) => x.id === g)) return null;
    return { state: saveVm(ev.state, key, { ...vm, sel: g, ...(await roleCredits(r.params.id, g)) }, [key]) };
  },
});
