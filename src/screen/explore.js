// Explorar tab: sub-genres (interests), awards and videos. Own lean queries: the app's versions weigh 30-380 KB.
import { op, gql, cached } from "../net.js";
import { edges, titleItem, imageUrl, fmtRuntime } from "../parse.js";
import { saveVm, tabKey, vmKey, appendUnique } from "./state.js";
import { chipsBar, entryList, navTap, tap, button, empty, titleGridView } from "./ui.js";
import { slim, fat } from "./home.js";

const T = 9000;
const HOUR = 60 * 60 * 1000;
const PAGE = 30;
const CAP = 120; // paged lists stop here; the vm can reach ~13-20 KB, the real limit is the 64 KB screen state (pruned at 48 KB)
const VCAP = 48; // videos weigh ~250 bytes each
const PER_CAT = 8;

const CHIPS = [
  { id: "interests", label: ["Subgéneros", "Sub-genres"] },
  { id: "awards", label: ["Premios", "Awards"] },
  { id: "videos", label: ["Videos", "Videos"] },
];

// Every event here was checked to return titles (test/screen-explore.test.mjs runs one test per event).
export const EVENTS = [
  { id: "ev0000003", label: ["Premios Óscar", "Academy Awards"], cat: "bestPicture" },
  { id: "ev0000292", label: ["Globos de Oro", "Golden Globes"] },
  { id: "ev0000123", label: ["BAFTA", "BAFTA"] },
  { id: "ev0000223", label: ["Premios Emmy", "Primetime Emmys"] },
  { id: "ev0000147", label: ["Festival de Cannes", "Cannes Film Festival"] },
  { id: "ev0000598", label: ["Premios del Sindicato de Actores", "Actor Awards (SAG)"] },
  { id: "ev0000133", label: ["Critics' Choice", "Critics' Choice"] },
  { id: "ev0000299", label: ["Premios Goya", "Goya Awards"] },
  { id: "ev0000001", label: ["Premios Ariel", "Ariel Awards"] },
];
const eventOf = (id) => EVENTS.find((e) => e.id === id);
const lang = (ctx) => (ctx?.lang === "en" ? 1 : 0);

// ---- data ----

const TITLE_FIELDS = "id titleText { text } titleType { id canHaveEpisodes } startYear: releaseYear { year } primaryImage { url } ratingsSummary { aggregateRating }";
const toItems = (conn) => edges(conn).map((n) => titleItem(n.title && { ...n.title, releaseYear: { startYear: n.title.startYear?.year } })).filter(Boolean).map(slim);
const pageOf = (d) => ({ items: toItems(d.advancedTitleSearch), next: d.advancedTitleSearch?.pageInfo?.hasNextPage ? d.advancedTitleSearch.pageInfo.endCursor : null, total: d.advancedTitleSearch?.total || 0 });

const interestTitles = (id, after) => gql(
  `query($i: InterestSearchConstraint, $n: Int!, $after: String) { advancedTitleSearch(first: $n, after: $after, constraints: { interestConstraint: $i }, sort: { sortBy: POPULARITY, sortOrder: ASC }) { total pageInfo { hasNextPage endCursor } edges { node { title { ${TITLE_FIELDS} } } } } }`,
  { i: { allInterestIds: [id] }, n: PAGE, ...(after ? { after } : {}) }, { timeoutMs: T },
).then(pageOf);

// winners: only winners; otherwise every nomination (winners included). cat: IMDb's category id or "".
const awardTitles = (eventId, winners, cat, after) => gql(
  `query($a: AwardSearchConstraint, $n: Int!, $after: String) { advancedTitleSearch(first: $n, after: $after, constraints: { awardConstraint: $a }, sort: { sortBy: RELEASE_DATE, sortOrder: DESC }) { total pageInfo { hasNextPage endCursor } edges { node { title { ${TITLE_FIELDS} } } } } }`,
  { a: { allEventNominations: [{ eventId, ...(winners ? { winnerFilter: "WINNER_ONLY" } : {}), ...(cat ? { searchAwardCategoryId: cat } : {}) }] }, n: PAGE, ...(after ? { after } : {}) }, { timeoutMs: T },
).then(pageOf);

const loadCategories = () => cached("imdb.explore.cats", 6 * HOUR, async () => {
  const d = await gql(`{ interestCategories(first: 30) { edges { node { text interests(first: ${PER_CAT}) { edges { node { id primaryText { text } } } } } } } }`, {}, { timeoutMs: T });
  return edges(d.interestCategories).map((c) => ({ t: c.text, i: edges(c.interests).map((n) => [n.id, n.primaryText?.text]).filter((p) => p[0] && p[1]) })).filter((c) => c.t && c.i.length);
});

const VIDEO = "id name { value } thumbnail { url } runtime { value } primaryTitle { id titleText { text } }";
const mapVideo = (n) => n?.id ? ({
  id: n.id, t: n.name?.value || n.primaryTitle?.titleText?.text || "",
  s: [n.primaryTitle?.titleText?.text, fmtRuntime(n.runtime?.value)].filter(Boolean).join(" · "),
  th: n.thumbnail?.url ? imageUrl(n.thumbnail.url, 240) : "",
}) : null;

// kind: trending | recent | clips. Only clips have a cursor.
const videoPage = (kind, n, after) => cached(`imdb.explore.vid.${kind}.${n}.${after || ""}`, 30 * 60 * 1000, async () => {
  if (kind === "trending") return { items: edges({ edges: (await gql(`query($n: Int!) { trendingTitles(limit: $n) { titles { latestTrailer { ${VIDEO} } } } }`, { n }, { timeoutMs: T })).trendingTitles?.titles?.map((t) => ({ node: t.latestTrailer })) }).map(mapVideo).filter(Boolean), next: null };
  if (kind === "recent") return { items: ((await gql(`query($n: Int!) { recentVideos(limit: $n) { videos { ${VIDEO} } } }`, { n }, { timeoutMs: T })).recentVideos?.videos || []).map(mapVideo).filter(Boolean), next: null };
  const c = (await gql(`query($n: Int!, $after: ID) { videoRecommendations(first: $n, after: $after, context: { displayType: PORTRAIT_ORIENTATION supportedAdTypes: [DISPLAY_AD] }) { edges { node { __typename ... on VideoRecommendationsVideoItem { video { ${VIDEO} } } } } pageInfo { hasNextPage endCursor } } }`, { n, ...(after ? { after } : {}) }, { timeoutMs: T })).videoRecommendations;
  return { items: edges(c).map((x) => mapVideo(x.video)).filter(Boolean), next: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null };
});

const KINDS = [
  { id: "trending", label: ["Tráileres en tendencia", "Trending trailers"] },
  { id: "recent", label: ["Recientes", "Recent"] },
  { id: "clips", label: ["Clips", "Clips"] },
];

const awardName = (w) => {
  const e = w?.awardedEntities;
  return e?.awardNames?.[0]?.name?.nameText?.text || e?.awardTitles?.[0]?.title?.ignoreUseGetUserPreferredTitleTxt?.text || "";
};
// A gala in progress: null while there is none (the usual case).
const liveResults = () => op("EventLiveResultsQuery", { limit: 3 }, { timeoutMs: 6000 }).then((d) => {
  const r = d?.eventLiveResults;
  if (!r) return null;
  const ws = r.eventEditionAward?.winners;
  const list = (Array.isArray(ws) ? ws : edges(ws)).map((w) => [w.category?.text, awardName(w)].filter(Boolean).join(": ")).filter(Boolean).slice(0, 3);
  const t = r.displayTitle?.value || r.eventEditionAward?.awardName || "";
  return t ? { t, d: r.displayDescription?.value || "", w: list } : null;
}).catch(() => null);

async function loadSel(sel) {
  if (sel === "awards") return { sel, live: await liveResults() };
  if (sel === "videos") {
    const rs = await Promise.allSettled(KINDS.map((k) => videoPage(k.id, 8)));
    if (rs.every((r) => r.status === "rejected")) throw rs[0].reason;
    return { sel, rows: KINDS.map((k, i) => ({ id: k.id, items: rs[i].status === "fulfilled" ? rs[i].value.items : [] })).filter((r) => r.items.length) };
  }
  return { sel: "interests", cats: await loadCategories() };
}

// ---- views ----

const sectionHead = (label, more) => ({
  type: "Row", gap: 8, children: [
    { type: "Text", text: label[0], textEn: label[1], style: "h3", flex: 1 },
    ...(more ? [{ type: "TextButton", labelText: "Ver todo", labelTextEn: "See all", onPressed: more }] : []),
  ],
});

const videoCard = (v, key) => ({
  type: "Column", key, gap: 4, width: 160, onTap: navTap("trailer", { videoId: v.id }), children: [
    ...(v.th ? [{ type: "Image", url: v.th, w: 160, h: 96, fit: "cover" }] : []),
    { type: "Text", text: v.t, style: "caption", maxLines: 2 },
    ...(v.s ? [{ type: "Text", text: v.s, style: "caption", color: "muted", maxLines: 1 }] : []),
  ],
});

const banner = (live) => ({
  type: "Card", key: "live", children: [{
    type: "Column", gap: 4, padding: 12, children: [
      { type: "Text", text: live.t, style: "h4", maxLines: 2 },
      ...(live.d ? [{ type: "Text", text: live.d, style: "caption", maxLines: 2 }] : []),
      ...live.w.map((w, i) => ({ type: "Text", key: "live-w" + i, text: w, maxLines: 2 })),
    ],
  }],
});

function view(vm) {
  const chips = chipsBar(CHIPS, vm.sel, "explorePick");
  let body;
  if (vm.sel === "awards") {
    body = {
      type: "Column", gap: 12, children: [
        ...(vm.live ? [banner(vm.live)] : []),
        entryList(EVENTS.map((e) => ({ title: e.label, onTap: navTap("awardEvent", { eventId: e.id }) })), { key: "event" }),
      ],
    };
  } else if (vm.sel === "videos") {
    body = {
      type: "Column", gap: 16, children: vm.rows.map((r) => ({
        type: "Column", key: "vrow-" + r.id, gap: 8, children: [
          sectionHead(KINDS.find((k) => k.id === r.id).label, navTap("videoList", { kind: r.id })),
          { type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 12, children: r.items.map((v) => videoCard(v, `v-${r.id}-${v.id}`)) }] },
        ],
      })),
    };
  } else {
    body = {
      type: "Column", gap: 16, children: vm.cats.map((c, ci) => ({
        type: "Column", key: "cat-" + ci, gap: 8, children: [
          { type: "Text", text: c.t, style: "h3" },
          { type: "Row", wrap: true, gap: 8, children: c.i.map(([id, name]) => ({ ...button(name, navTap("interest", { id })), key: `in-${ci}-${id}`, borderRadius: "full" })) },
        ],
      })),
    };
  }
  return { type: "Column", gap: 16, children: [chips, body] };
}

// Nested grid (as search.js does) + a "Más" button, since a nested list may not report its end.
const grid = (vm, route, params) => {
  const more = tap("more", { route, params });
  return [
    titleGridView(vm.items.map(fat), { key: route + "-grid", padded: false, onEndReached: vm.next ? more : undefined, done: !vm.next }),
    ...(vm.next ? [button(["Más", "More"], more)] : []),
  ];
};

const interestRoute = {
  async load({ id }) {
    if (!/^in\d+$/.test(String(id))) throw kino.error("not_found", "invalid interest id", { userMessage: "Subgénero no disponible." });
    const [info, page] = await Promise.all([
      cached("imdb.explore.interest." + id, 6 * HOUR, async () => {
        const i = (await op("InterestQuery", { id }, { timeoutMs: T })).interest;
        return { name: i?.primaryText?.text || "", kind: i?.secondaryText?.text || "", desc: i?.description?.value?.plainText || "", img: i?.primaryImage?.url ? imageUrl(i.primaryImage.url, 600) : "" };
      }),
      interestTitles(id),
    ]);
    if (!info.name) throw kino.error("not_found", "interest not found", { userMessage: "Subgénero no disponible." });
    return { id, ...info, ...page };
  },
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const page = await interestTitles(id, vm.next);
    const { items, capped } = appendUnique(vm.items, page.items, CAP);
    return { ...vm, items, next: page.next && !capped ? page.next : null };
  },
  title: (vm) => vm.name,
  view: (vm, ctx) => ({
    type: "Column", gap: 12, children: [
      ...(vm.img ? [{ type: "Image", url: vm.img, aspect: "16:9", fit: "cover" }] : []),
      ...(vm.kind ? [{ type: "Text", text: vm.kind, style: "caption", color: "muted" }] : []),
      ...(vm.desc ? [{ type: "Text", text: vm.desc, maxLines: 6 }] : []),
      ...(vm.items.length ? grid(vm, "interest", ctx?.route?.params || { id: vm.id }) : [empty(["Sin resultados", "No results"])]),
    ],
  }),
};

const loadAward = async (eventId, winners, cat) => ({ eventId, winners, cat, ...(await awardTitles(eventId, winners, cat)) });

const awardRoute = {
  async load({ eventId, winners }) {
    const ev = eventOf(eventId);
    if (!ev) throw kino.error("not_found", "unknown event", { userMessage: "Premio no disponible." });
    return loadAward(eventId, winners !== false, ev.cat || "");
  },
  async more(vm) {
    if (!vm.next) return vm;
    const page = await awardTitles(vm.eventId, vm.winners, vm.cat, vm.next);
    const { items, capped } = appendUnique(vm.items, page.items, CAP);
    return { ...vm, items, next: page.next && !capped ? page.next : null };
  },
  title: (vm, ctx) => eventOf(vm.eventId)?.label[lang(ctx)] || "",
  view(vm, ctx) {
    const ev = eventOf(vm.eventId);
    const picks = [
      chipsBar([{ id: "winners", label: ["Ganadores", "Winners"] }, { id: "nominees", label: ["Nominados", "Nominees"] }], vm.winners ? "winners" : "nominees", "awardPick", { key: "chips-awardPick" }),
      ...(ev?.cat ? [chipsBar([{ id: ev.cat, label: ["Mejor película", "Best picture"] }, { id: "all", label: ["Todas las categorías", "All categories"] }], vm.cat || "all", "awardCat", { key: "chips-awardCat" })] : []),
    ];
    return {
      type: "Column", gap: 12, children: [
        ...picks,
        ...(vm.items.length ? grid(vm, "awardEvent", ctx?.route?.params || { eventId: vm.eventId }) : [empty(["Sin resultados", "No results"])]),
      ],
    };
  },
};

const videoListRoute = {
  async load({ kind }) {
    const k = KINDS.find((x) => x.id === kind);
    if (!k) throw kino.error("not_found", "unknown video list", { userMessage: "Lista no disponible." });
    return { kind, ...(await videoPage(kind, 24)) };
  },
  async more(vm) {
    if (!vm.next) return vm;
    const page = await videoPage(vm.kind, 24, vm.next);
    const { items, capped } = appendUnique(vm.items, page.items, VCAP);
    return { ...vm, items, next: page.next && !capped ? page.next : null };
  },
  title: (vm, ctx) => KINDS.find((k) => k.id === vm.kind)?.label[lang(ctx)] || "",
  view: (vm, ctx) => (!vm.items.length ? empty(["Sin videos", "No videos"]) : {
    type: "Column", children: [
      ...vm.items.map((v) => ({
        type: "ListTile", key: "vl-" + v.id, title: v.t, ...(v.s ? { subtitle: v.s } : {}),
        ...(v.th ? { leading: { type: "Image", url: v.th, w: 96, h: 64, fit: "cover" } } : {}),
        onTap: navTap("trailer", { videoId: v.id }),
      })),
      ...(vm.next ? [button(["Más", "More"], tap("more", { route: "videoList", params: ctx?.route?.params || { kind: vm.kind } }))] : []),
    ],
  }),
};

export const routes = { interest: interestRoute, awardEvent: awardRoute, videoList: videoListRoute };

// Chip events re-render the current screen's vm in place (same key), as rankingsPick does for the tab.
const pickAward = (change) => async (ev) => {
  const r = ev.route;
  const key = vmKey(r?.name, r?.params);
  const vm = ev.state?.vm?.[key];
  if (r?.name !== "awardEvent" || !vm) return null;
  const next = change(vm, String(ev.value ?? ev.arg ?? ""));
  if (!next) return null;
  return { state: saveVm(ev.state, key, await loadAward(vm.eventId, next.winners, next.cat), [key]) };
};

export const events = {
  async explorePick(ev) {
    const sel = String(ev.value ?? ev.arg ?? "");
    if (!CHIPS.some((c) => c.id === sel)) return null;
    return { state: saveVm(ev.state, tabKey("explore"), await loadSel(sel)) };
  },
  awardPick: pickAward((vm, v) => (v === "winners" || v === "nominees" ? { winners: v === "winners", cat: vm.cat } : null)),
  awardCat: pickAward((vm, v) => {
    const ev = eventOf(vm.eventId);
    return ev?.cat && (v === ev.cat || v === "all") ? { winners: vm.winners, cat: v === "all" ? "" : v } : null;
  }),
};

export const tabs = [{ id: "explore", label: ["Explorar", "Explore"], order: 3, icon: "movie", load: () => loadSel("interests"), view }];
