// Pure node builders shared by every screen module. No network, no state: each returns a Kino screen node.
const MAX_ROW = 60; // titles drawn all at once inside a scroll
const MAX_LIST = 500;
const KINO_ITEM = ["id", "ref", "title", "kind", "poster", "backdrop", "year", "rating", "badges", "progress", "adult"];

const str = (v) => (v == null ? "" : String(v));
// A label is a string or an [es, en] pair; returns the es/en fields under `field` ("text" -> text/textEn).
const loc = (field, v) => {
  if (Array.isArray(v)) return { [field]: str(v[0]), [field + "En"]: str(v[1] ?? v[0]) };
  return { [field]: str(v) };
};
const lbl = (es, en) => ({ labelText: es, labelTextEn: en });
const isTv = (ctx) => ctx?.device === "tv";
const text = (label, extra) => ({ type: "Text", ...loc("text", label), ...extra });

// An event arg is a string in Kino (screens.en.md:398), so objects travel as JSON; screenEvent parses them back once.
export const tap = (event, arg) => (arg === undefined ? { event } : { event, arg: JSON.stringify(arg) });
export const navTap = (route, params) => tap("nav", { route, params: params || {} });

const kinoItem = (it) => {
  const o = {};
  for (const k of KINO_ITEM) if (it[k] != null) o[k] = it[k];
  if (!o.ref) o.ref = "title:" + o.id;
  if (!o.kind) o.kind = "movie";
  return o;
};

// One native card whose tap goes to the plugin's own title screen. focusData feeds a TV hero's slots.
const slug = (title) => str(Array.isArray(title) ? title[1] ?? title[0] : title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "row";

const card = (it, size, prefix) => {
  const item = kinoItem(it);
  const fd = { title: str(item.title), ref: item.ref, kind: item.kind, id: str(item.id) };
  const bg = str(item.backdrop || item.poster);
  if (bg.startsWith("https://")) fd.backdrop = bg;
  if (item.year != null) fd.subtitle = str(item.year);
  return { type: "titleCard", key: prefix + "-c" + str(item.id), item, size, onTap: navTap("title", { id: str(item.id) }), focusData: fd };
};

export { card as titleCardNode };
const cards = (items, max, size, prefix) => (items || []).filter((it) => it && it.id != null).slice(0, max).map((it) => card(it, size, prefix));

export function button(label, onPressed, { primary = false } = {}) {
  return primary
    ? { type: "ElevatedButton", ...loc("labelText", label), onPressed }
    : { type: "Button", variant: "secondary", ...loc("labelText", label), onPressed };
}

export const watchButton = (imdbId, kind) =>
  button(["Dónde verlo", "Where to watch"], { go: { titleByIds: { imdb: imdbId, kind: kind === "series" ? "series" : "movie" } } }, { primary: true });

const header = (title, more) => ({
  type: "Row", gap: 8, children: [
    { ...text(title, { style: "h3" }), flex: 1 },
    ...(more ? [{ type: "TextButton", ...lbl("Ver más", "More"), onPressed: more }] : []),
  ],
});

const hscroll = (children) => ({ type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 12, children }] });

// title: [es, en]; more: an action (e.g. {event:"more", arg}) shown as a "Ver más" button.
// Keys must be unique in a tree: `key` prefixes the card keys (default: slug of the title); pass distinct ones if titles repeat.
export function titleRow(title, items, { more, key } = {}) {
  return { type: "Column", gap: 8, children: [header(title, more), hscroll(cards(items, MAX_ROW, "small", key ?? slug(title)))] };
}

// ListView with columns: lazy, so it may hold more than 60 cards and supports onEndReached.
// Root grids get their own outer padding (the scaffold adds none to a ListView body); nested ones (padded:false) sit inside a padded Column.
export function titleGridView(items, { onEndReached, done, loadingMore, key = "grid", padded = true } = {}) {
  return {
    type: "ListView", key, gap: { compact: 12, expanded: 16 }, ...(padded ? { padding: { compact: 16, expanded: 24 } } : {}), columns: { compact: 3, medium: 4, expanded: 6 }, items: cards(items, MAX_LIST, "small", key),
    ...(onEndReached ? { onEndReached } : {}), ...(done ? { done: true } : {}), ...(loadingMore ? { loadingMore: true } : {}),
    empty: empty(["Sin resultados", "No results"]),
  };
}

export function personRow(title, people, { key } = {}) {
  const prefix = key ?? slug(title);
  const tiles = (people || []).filter((p) => p && p.id != null).slice(0, MAX_ROW).map((p) => ({
    type: "Column", key: prefix + "-" + str(p.id), gap: 8, width: 96, crossAxisAlignment: "center", onTap: navTap("person", { id: str(p.id) }),
    children: [
      { type: "CircleAvatar", radius: 40, ...(p.image ? { image: p.image } : {}), text: str(p.name).slice(0, 2).toUpperCase(), labelText: str(p.name) },
      { type: "Text", text: str(p.name), style: "caption", maxLines: 2 },
      ...(p.subtitle ? [{ type: "Text", text: str(p.subtitle), style: "caption", maxLines: 2 }] : []),
    ],
  }));
  return { type: "Column", gap: 8, children: [header(title), hscroll(tiles)] };
}

const EDGE = "hero-edge";
const edgeOk = (ctx) => !isTv(ctx) && !!ctx?.caps?.includes("immersive");
const VIDEO = (ref) => ({ type: "video", key: "hero-video", source: { ref }, aspect: "16:9" });
const info = ({ title, subtitle, text: body, chips, buttons }) => [
  { type: "Text", text: str(title), style: "h2", maxLines: 2 },
  ...(subtitle ? [{ type: "Text", text: str(subtitle), style: "caption", color: "muted", maxLines: 2 }] : []),
  ...(chips && chips.length ? [{ type: "Row", gap: 8, children: chips.map((c) => ({ type: "Badge", text: str(c) })) }] : []),
  ...(body ? [{ type: "Text", text: str(body), maxLines: 3 }] : []),
  ...(buttons.length ? [{ type: "Row", gap: 8, children: buttons }] : []),
];
// A bare icon is lost on a busy picture: a solid primary circle round it (the icon reads in the role's on-colour).
const playBtn = (play) => ({ type: "Column", key: "hero-play", background: "primary", borderRadius: "full", padding: 12, children: [
  { type: "IconButton", icon: "play", ...lbl("Ver tráiler", "Watch trailer"), onPressed: play },
] });
const stopBtn = (stop) => ({ type: "IconButton", icon: "close", ...lbl("Cerrar video", "Close video"), onPressed: stop });

// Full-bleed phone hero (heroCard has no edge-to-edge option), no overlays: 16:9 picture (or the inline video in the same
// slot) + the info below it with 16 dp sides. While the video plays, a `hero-bar` row above it holds the close-video control.
// scaffold() puts this block unpadded in the scroll; the AppBar above it carries Close/Back and Search.
function edgeHero({ image, play, stop, video, ...o }) {
  const media = video ? VIDEO(video) : {
    type: "Stack", key: "hero-media", children: [
      { type: "Image", url: image, aspect: "16:9", fit: "cover", alt: str(o.title) },
      ...(play ? [{ type: "Column", crossAxisAlignment: "center", mainAxisAlignment: "center", positioned: { left: 0, right: 0, top: 0, bottom: 0 }, children: [playBtn(play)] }] : []),
    ],
  };
  return { type: "Column", key: EDGE, gap: 0, children: [
    ...(video ? [{ type: "Row", key: "hero-bar", gap: 8, children: [stopBtn(stop)] }] : []), media, { type: "Column", gap: 8, padding: 16, children: info(o) },
  ] };
}

// play: action that starts the inline trailer; video: the trailer's ref while playing (swaps the picture); stop: action to go back.
export function hero(ctx, { image, title, subtitle, text: body, chips, buttons, play, stop, video } = {}) {
  const btns = (buttons || []).slice(0, 2);
  if (edgeOk(ctx) && str(image).startsWith("https://")) return edgeHero({ image, title, subtitle, text: body, chips, buttons: btns, play, stop, video });
  const tog = video ? button(["Cerrar video", "Close video"], stop) : play ? button(["▶ Ver tráiler", "▶ Watch trailer"], play, { primary: true }) : null;
  const all = [...(tog ? [tog] : []), ...btns].slice(0, isTv(ctx) ? 3 : 2);
  if (!isTv(ctx)) {
    const card = { type: "heroCard", title: str(title), ...(image ? { image } : {}), ...(body || subtitle ? { text: str(body || subtitle) } : {}), ...(all.length ? { buttons: all } : {}) };
    return video ? { type: "Column", gap: 8, children: [card, VIDEO(video)] } : card;
  }
  // TV: header driven by focus when Kino supports it (caps), else fixed. The first button carries the initial focusData.
  const slots = ctx.caps?.includes("focusDetails");
  const s = (name) => (slots ? { focusSlot: name } : {});
  const fd = { title: str(title), ...(subtitle ? { subtitle: str(subtitle) } : {}), ...(str(image).startsWith("https://") ? { backdrop: image } : {}) };
  return {
    type: "Column", gap: 12, children: [
      ...(video ? [VIDEO(video)] : image ? [{ type: "Image", url: image, fit: "cover", h: 240, ...s("backdrop") }] : []),
      { type: "Text", text: str(title), style: "h1", ...s("title") },
      ...(subtitle ? [{ type: "Text", text: str(subtitle), style: "caption", ...s("subtitle") }] : []),
      ...(chips && chips.length ? [{ type: "Row", gap: 8, children: chips.map((c) => ({ type: "Badge", text: str(c) })) }] : []),
      ...(body ? [{ type: "Text", text: str(body), maxLines: 4 }] : []),
      ...(all.length ? [{ type: "Row", gap: 8, children: slots ? all.map((b, i) => (i === 0 ? { ...b, focusData: fd } : b)) : all }] : []),
    ],
  };
}

export function chipsBar(options, value, event, { key } = {}) {
  return {
    type: "Chips", key: key ?? "chips-" + event, value, onChanged: event,
    options: (options || []).map((o) => ({ value: str(o.id), ...loc("label", o.label) })),
  };
}

// Callers with more than one entryList in a tree pass distinct `key`s.
export function entryList(entries, { key } = {}) {
  return {
    type: "Column", children: (entries || []).slice(0, MAX_LIST).map((e, i) => ({
      type: "ListTile", key: `${key ?? "list"}-${i}`, ...loc("title", e.title), ...(e.subtitle ? loc("subtitle", e.subtitle) : {}), onTap: e.onTap,
    })),
  };
}

// Section links as a 2-column grid of pill buttons (4 on a TV): entries = [{title:[es,en], onTap}].
export function linkGrid(entries, { key } = {}) {
  return {
    type: "Row", wrap: true, gap: 8, children: (entries || []).slice(0, 32).map((e, i) => ({
      type: "Button", variant: "secondary", key: `${key ?? "links"}-${i}`, ...loc("labelText", e.title), onPressed: e.onTap,
      fill: true, borderRadius: "full", span: { compact: 6, expanded: 3 },
    })),
  };
}

export const textBlock = (title, body) => ({
  type: "Column", gap: 8, children: [...(title ? [text(title, { style: "h4" })] : []), { type: "Text", text: str(body) }],
});

export const skeleton = () => ({
  type: "Column", gap: 12, padding: 16, children: [
    { type: "Skeleton", shape: "block", height: 160 },
    { type: "Skeleton", shape: "line", lines: 3 },
    { type: "Row", gap: 12, children: [1, 2, 3].map(() => ({ type: "Skeleton", shape: "card", width: 120 })) },
  ],
});

export const empty = (msg) => ({ type: "emptyState", ...loc("title", msg) });

export const errorView = (msg) => ({
  type: "Column", gap: 12, crossAxisAlignment: "center", children: [
    { type: "errorState", ...loc("title", msg) },
    button(["Reintentar", "Retry"], "retry", { primary: true }),
  ],
});

const TAB_ICONS = ["home", "star", "search", "list", "tv"];
// A ListView/scroll body scrolls itself (keeps lazy loading); anything else goes in one vertical scroll.
// Kino keeps a scroll's offset per key, so each route/tab gets its own (a Kino key is [A-Za-z0-9._~-]{1,128}).
export const scrollKey = (k) => {
  const c = str(k).replace(/[^A-Za-z0-9._~-]/g, "_");
  if (c.length <= 128) return c || "body";
  let h = 5381;
  for (let i = 0; i < c.length; i++) h = ((h * 33) ^ c.charCodeAt(i)) >>> 0;
  return c.slice(0, 118) + "~" + h.toString(36).slice(0, 9);
};
const scroll = (body, pad, sk) => (body.type === "ListView" || body.type === "SingleChildScrollView"
  ? { ...body, flex: 1, ...(sk ? { key: scrollKey(sk) } : {}) }
  : { type: "SingleChildScrollView", flex: 1, ...(sk ? { key: scrollKey(sk) } : {}), children: [{ type: "Column", padding: pad, gap: 16, children: [body] }] });

// A tab beyond the 5 slots (Buscar) takes the 5th slot, so the selected item is the current tab and Inicio stays pressable.
const barTabs = (ts, currentTab) => {
  const cur = ts.find((tb) => tb.id === currentTab);
  return cur && !ts.slice(0, 5).includes(cur) ? [...ts.slice(0, 4), cur] : ts.slice(0, 5);
};
const navBar = (nav, currentTab) => ({
  type: "NavigationBar", value: nav.some((tb) => tb.id === currentTab) ? currentTab : nav[0].id, onChanged: "tab",
  items: nav.map((tb, i) => ({ key: tb.id, icon: tb.icon || TAB_ICONS[i % TAB_ICONS.length], ...loc("label", tb.label) })),
});

// tabs: [{id, label:[es,en], icon?}]. back: true on pushed routes (leading pops), else leading closes the screen.
// search: false on the search screen itself. The button opens the pushed "search" route from any screen of the plugin.
export function scaffold(ctx, { title, body, tabs, currentTab, back, scrollId, search = true } = {}) {
  const ts = tabs || [];
  const searchBtn = { type: "IconButton", icon: "search", ...lbl("Buscar", "Search"), onPressed: navTap("search") };
  const name = title || "KIMDb";
  if (isTv(ctx) && ctx.caps?.includes("immersive")) {
    const nav = barTabs(ts, currentTab);
    return {
      type: "Scaffold", immersive: true,
      body: { type: "Column", padding: 24, gap: 8, children: [search ? { type: "Row", gap: 8, crossAxisAlignment: "center", children: [searchBtn, { ...text(name, { style: "h2" }), flex: 1 }] } : { ...text(name, { style: "h2" }) }, scroll(body, 0, scrollId)] },
      ...(nav.length >= 2 ? {
        bottomNavigationBar: navBar(nav, currentTab),
      } : {}),
    };
  }
  // Phone: the plugin's own merged bar for every screen: Close (or Back) at the start, Search at the end.
  const tv = isTv(ctx);
  const home = ts[0]?.id;
  const away = !tv && !back && ts.length >= 2 && currentTab && currentTab !== home; // a root tab other than Inicio
  const cur = away ? ts.find((x) => x.id === currentTab) : null;
  const toHome = { event: "tab", arg: String(home) };
  const first = body.type === "Column" && body.children?.[0];
  // The edge hero keeps its full width; the rest of the page keeps 16 dp. The Scaffold handles the insets.
  const edge = edgeOk(ctx) && first?.key === EDGE;
  const main = edge
    ? { type: "SingleChildScrollView", flex: 1, ...(scrollId ? { key: scrollKey(scrollId) } : {}), children: [{ type: "Column", gap: 16, children: [first, { type: "Column", padding: 16, gap: 16, children: body.children.slice(1) }] }] }
    : scroll(body, 16, scrollId);
  return {
    type: "Scaffold",
    appBar: {
      // No hairline, and the page below painted in the bar's own colour (surface, like the bottom bar): one seamless screen.
      type: "AppBar", mergeWithKinoBar: true, dense: true, divider: false, ...loc("title", cur ? cur.label : name),
      leading: back
        ? { type: "IconButton", icon: "arrow_back", ...lbl("Atrás", "Back"), onPressed: "back" }
        : cur ? { type: "IconButton", icon: "arrow_back", ...lbl("Atrás", "Back"), onPressed: toHome }
        : { type: "IconButton", icon: "close", ...lbl("Cerrar", "Close"), onPressed: { close: true } },
      ...(search ? { actions: [searchBtn] } : {}),
      // The TV keeps the TabBar here; phones navigate with the bottom NavigationBar.
      ...(ts.length >= 2 && !back && tv ? { bottom: { type: "TabBar", key: "tabs", value: currentTab || ts[0].id, onChanged: "tab", tabs: ts.map((tb) => ({ value: tb.id, ...loc("label", tb.label) })) } } : {}),
    },
    // A ListView draws no box of its own: its fill goes on a Column round it.
    body: main.type === "ListView" ? { type: "Column", flex: 1, background: "surface", children: [main] } : { ...main, background: "surface" },
    // System Back on a tab other than Inicio goes to Inicio; on Inicio it closes as usual.
    ...(cur ? { onBack: toHome } : {}),
    ...(!back && !tv && ts.slice(0, 5).length >= 2 ? { bottomNavigationBar: navBar(barTabs(ts, currentTab), currentTab) } : {}),
  };
}
