// Person page (route "person") and its sub-routes: bio, filmography (by role), awards, trivia, news.
import { op, gql } from "../net.js";
import { titleItem, imageUrl, fmtDate, edges } from "../parse.js";
import { navTap, button, titleRow, entryList, linkGrid, textBlock, hero, empty } from "./ui.js";

export const tabs = [];
export const events = {};

const str = (v) => (v == null ? "" : String(v));
const cut = (s, n) => (str(s).length > n ? str(s).slice(0, n - 1) + "…" : str(s));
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
    ]),
  ]);
}

// shortcut: first 100 credits only (Keanu has 280 with extras), page the query if complete lists are needed.
async function loadFilmography({ id }) {
  const d = await gql(CREDITS, { id, n: 100 });
  const groups = [];
  const seen = new Set();
  for (const c of edges(d?.name?.credits)) {
    const t = c.title;
    const title = t?.ignoreUseGetUserPreferredTitleTxt?.text;
    const k = c.category?.id + t?.id;
    if (!t?.id || !title || seen.has(k)) continue;
    seen.add(k);
    let g = groups.find((x) => x.id === c.category?.id);
    if (!g) groups.push((g = { id: c.category?.id, role: c.category?.text || "", items: [] }));
    g.items.push({ id: t.id, t: title, y: t.releaseYear?.startYear || 0, r: t.ratingsSummary?.aggregateRating || 0 });
  }
  return { id, groups };
}

function viewFilmography(vm) {
  if (!vm.groups.length) return empty(["Sin créditos", "No credits"]);
  return col(vm.groups.map((g) => textBlockList(g)));
}
// Own tiles with role-scoped keys: entryList keys (e0, e1...) would repeat across groups.
const textBlockList = (g) => ({
  type: "Column", gap: 8, children: [
    { type: "Text", text: g.role + " (" + g.items.length + ")", style: "h4" },
    ...g.items.map((i, n) => ({
      type: "ListTile", key: g.id + n, title: i.t, subtitle: [i.y ? String(i.y) : "", i.r ? "★ " + i.r : ""].filter(Boolean).join(" · "),
      onTap: navTap("title", { id: i.id }),
    })),
  ],
});

const overview = (id) => op("NameOverviewQuery", { nConst: id, limit: 1, professionsLimit: 1, knownForLimit: 1 });

async function loadBio({ id }) {
  const n = (await overview(id))?.name || {};
  const h = n.height?.displayableProperty?.value?.plainText;
  return { id, bio: cut(n.bio?.text?.plainText, 4000), birthName: n.birthName?.text || "", height: h || "", akas: (n.akas?.edges || []).map((e) => e?.node?.text).filter(Boolean) };
}
const viewBio = (vm) => {
  const rows = [];
  if (vm.birthName) rows.push(textBlock(["Nombre de nacimiento", "Birth name"], vm.birthName));
  if (vm.height) rows.push(textBlock(["Estatura", "Height"], vm.height));
  if (vm.bio) rows.push(textBlock(["Biografía", "Biography"], vm.bio));
  return rows.length ? col(rows) : empty(["Sin biografía", "No biography"]);
};

async function loadAwards({ id }) {
  const d = await op("NameAwardsQuery", { nConst: id, limit: 60, after: "" });
  const items = edges(d?.name?.awardNominations).map((n) => {
    const ent = n.awardedEntities || {};
    const t = (ent.awardTitles || ent.secondaryAwardTitles || [])[0]?.title;
    return {
      ev: n.award?.eventEdition?.event?.text || n.award?.awardName || "", y: n.award?.eventEdition?.year || 0,
      cat: n.category?.text || "", win: !!n.isWinner, tid: t?.id, t: t?.ignoreUseGetUserPreferredTitleTxt?.text || "",
    };
  });
  return { id, items };
}
const viewAwards = (vm, ctx) => !vm.items.length ? empty(["Sin premios", "No awards"]) : entryList(vm.items.map((a) => ({
  title: `${a.ev} ${a.y || ""}`.trim() + (a.cat ? " · " + a.cat : ""),
  subtitle: [a.win ? (lang(ctx) === "en" ? "Winner" : "Ganador") : (lang(ctx) === "en" ? "Nominee" : "Nominado"), a.t].filter(Boolean).join(" · "),
  onTap: a.tid ? navTap("title", { id: a.tid }) : undefined,
})));

async function loadTrivia({ id }) {
  const d = await op("NameTriviaQuery", { id, limit: 30, after: "" });
  return { id, items: edges(d?.name?.trivia).map((n) => cut(n.text?.plainText, 500)).filter(Boolean) };
}
const viewTrivia = (vm) => vm.items.length ? col(vm.items.map((t) => ({ type: "Text", text: t }))) : empty(["Sin curiosidades", "No trivia"]);

async function loadNews({ id }) {
  const d = await op("NameRelatedNewsQuery", { nconst: id, limit: 15, after: "" });
  return { id, items: edges(d?.name?.news).map((n) => ({ id: n.id, t: cut(n.articleTitle?.plainText, 160), s: n.source?.homepage?.label || n.byline || "", d: str(n.date).slice(0, 10) })).filter((n) => n.id && n.t) };
}
const viewNews = (vm, ctx) => !vm.items.length ? empty(["Sin noticias", "No news"]) : entryList(vm.items.map((n) => ({
  title: n.t, subtitle: [n.s, n.d && fmtDate(n.d, lang(ctx))].filter(Boolean).join(" · "), onTap: navTap("article", { id: n.id }),
})));

export const routes = {
  person: { load: ({ id }) => load(id), view },
  personBio: { load: loadBio, view: viewBio },
  personFilmography: { load: loadFilmography, view: viewFilmography },
  personAwards: { load: loadAwards, view: viewAwards },
  personTrivia: { load: loadTrivia, view: viewTrivia },
  personNews: { load: loadNews, view: viewNews },
};
