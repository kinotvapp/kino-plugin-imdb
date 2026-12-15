var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/catalog.js
var home = async () => [];
var browse = async () => ({ items: [] });
var categories = async () => [];
var widget = async () => null;
var episodes = async () => ({ episodes: [] });

// src/meta.js
var meta = async () => null;

// src/video.js
var resolve = async () => {
  throw kino.error("not_found");
};

// src/screen/home.js
var home_exports = {};
__export(home_exports, {
  events: () => events,
  routes: () => routes,
  tabs: () => tabs
});
var tabs = [];
var routes = {};
var events = {};

// src/screen/rankings.js
var rankings_exports = {};
__export(rankings_exports, {
  events: () => events2,
  routes: () => routes2,
  tabs: () => tabs2
});
var tabs2 = [];
var routes2 = {};
var events2 = {};

// src/screen/search.js
var search_exports = {};
__export(search_exports, {
  events: () => events3,
  routes: () => routes3,
  tabs: () => tabs3
});
var tabs3 = [];
var routes3 = {};
var events3 = {};

// src/screen/news.js
var news_exports = {};
__export(news_exports, {
  events: () => events4,
  routes: () => routes4,
  tabs: () => tabs4
});
var tabs4 = [];
var routes4 = {};
var events4 = {};

// src/screen/cinemas.js
var cinemas_exports = {};
__export(cinemas_exports, {
  events: () => events5,
  routes: () => routes5,
  tabs: () => tabs5
});
var tabs5 = [];
var routes5 = {};
var events5 = {};

// src/screen/title.js
var title_exports = {};
__export(title_exports, {
  events: () => events6,
  routes: () => routes6,
  tabs: () => tabs6
});
var tabs6 = [];
var routes6 = {};
var events6 = {};

// src/screen/person.js
var person_exports = {};
__export(person_exports, {
  events: () => events7,
  routes: () => routes7,
  tabs: () => tabs7
});
var tabs7 = [];
var routes7 = {};
var events7 = {};

// src/screen/media.js
var media_exports = {};
__export(media_exports, {
  events: () => events8,
  routes: () => routes8,
  tabs: () => tabs8
});
var tabs8 = [];
var routes8 = {};
var events8 = {};

// src/screen/ui.js
var str = (v) => v == null ? "" : String(v);
var loc = (field, v) => {
  if (Array.isArray(v)) return { [field]: str(v[0]), [field + "En"]: str(v[1] ?? v[0]) };
  return { [field]: str(v) };
};
var lbl = (es, en) => ({ labelText: es, labelTextEn: en });
var isTv = (ctx) => ctx?.device === "tv";
var text = (label, extra) => ({ type: "Text", ...loc("text", label), ...extra });
function button(label, onPressed, { primary = false } = {}) {
  return primary ? { type: "ElevatedButton", ...loc("labelText", label), onPressed } : { type: "Button", variant: "secondary", ...loc("labelText", label), onPressed };
}
var skeleton = () => ({
  type: "Column",
  gap: 12,
  padding: 16,
  children: [
    { type: "Skeleton", shape: "block", height: 160 },
    { type: "Skeleton", shape: "line", lines: 3 },
    { type: "Row", gap: 12, children: [1, 2, 3].map(() => ({ type: "Skeleton", shape: "card", width: 120 })) }
  ]
});
var empty = (msg) => ({ type: "emptyState", ...loc("title", msg) });
var errorView = (msg) => ({
  type: "Column",
  gap: 12,
  crossAxisAlignment: "center",
  children: [
    { type: "errorState", ...loc("title", msg) },
    button(["Reintentar", "Retry"], "retry", { primary: true })
  ]
});
var TAB_ICONS = ["home", "star", "search", "list", "tv"];
var scroll = (body, pad) => body.type === "ListView" || body.type === "SingleChildScrollView" ? { ...body, flex: 1 } : { type: "SingleChildScrollView", flex: 1, children: [{ type: "Column", padding: pad, gap: 16, children: [body] }] };
function scaffold(ctx, { title, body, tabs: tabs10, currentTab, back } = {}) {
  const ts = tabs10 || [];
  const name = title || "IMDb";
  if (isTv(ctx) && ctx.caps?.includes("immersive")) {
    const nav = ts.slice(0, 5);
    return {
      type: "Scaffold",
      immersive: true,
      body: { type: "Column", padding: 24, gap: 8, children: [{ ...text(name, { style: "h2" }) }, scroll(body, 0)] },
      ...nav.length >= 2 ? {
        bottomNavigationBar: {
          type: "NavigationBar",
          value: currentTab || nav[0].id,
          onChanged: "tab",
          items: nav.map((tb, i) => ({ key: tb.id, icon: tb.icon || TAB_ICONS[i % TAB_ICONS.length], ...loc("label", tb.label) }))
        }
      } : {}
    };
  }
  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      ...loc("title", name),
      leading: back ? { type: "IconButton", icon: "arrow_back", ...lbl("Atr\xE1s", "Back"), onPressed: "back" } : { type: "IconButton", icon: "close", ...lbl("Cerrar", "Close"), onPressed: { close: true } },
      ...ts.length >= 2 && !back ? { bottom: { type: "TabBar", key: "tabs", value: currentTab || ts[0].id, onChanged: "tab", tabs: ts.map((tb) => ({ value: tb.id, ...loc("label", tb.label) })) } } : {}
    },
    body: scroll(body, 16)
  };
}

// src/screen/index.js
var MODS = [home_exports, rankings_exports, search_exports, news_exports, cinemas_exports, title_exports, person_exports, media_exports];
var STATE_LIMIT = 48 * 1024;
var tabs9 = [];
var routes9 = {};
var events9 = {};
function collect(mods) {
  tabs9 = mods.flatMap((m) => m.tabs || []).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  routes9 = Object.assign({}, ...mods.map((m) => m.routes || {}));
  events9 = Object.assign({}, ...mods.map((m) => m.events || {}));
}
collect(MODS);
var sortKeys = (v) => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v;
var vmKey = (route, params) => route + ":" + JSON.stringify(sortKeys(params || {}));
var tabKey = (id) => vmKey("main:" + id, {});
var rootRoute = { name: "main", params: {} };
var keyOfRoute = (route, state) => {
  if (!route || route.name === "main") return tabKey(state.tab || tabs9[0]?.id);
  return vmKey(route.name, route.params);
};
function pruneState(state, keepKeys = []) {
  const vm = {};
  for (const [k, v] of Object.entries(state.vm || {})) if (v != null) vm[k] = v;
  const order = (state.order || []).filter((k) => vm[k] != null);
  for (const k of Object.keys(vm)) if (!order.includes(k)) order.unshift(k);
  const removed = [];
  while (JSON.stringify({ ...state, vm, order }).length > STATE_LIMIT) {
    const i = order.findIndex((k2) => !keepKeys.includes(k2));
    if (i < 0) break;
    const [k] = order.splice(i, 1);
    delete vm[k];
    removed.push(k);
  }
  for (const k of removed) vm[k] = null;
  return { vm, order };
}
function saveVm(state, key, model, keepKeys = []) {
  state = state || {};
  const vm = { ...state.vm || {}, [key]: model };
  const order = (state.order || []).filter((k) => k !== key).concat(key);
  const tk = tabs9.length ? tabKey(state.tab || tabs9[0].id) : "";
  return pruneState({ ...state, vm, order }, [key, tk, ...keepKeys]);
}
var put = saveVm;
var ctxOf = (ev, route) => ({
  device: ev.device,
  size: ev.size,
  lang: ev.lang,
  caps: ev.caps,
  insets: ev.insets,
  state: ev.state || {},
  route: route || ev.route || rootRoute
});
var failToast = () => ({ toast: "No se pudo cargar. Int\xE9ntalo de nuevo.", toastEn: "Could not load. Try again." });
var defaultTab = () => tabs9[0];
var tabById = (id) => tabs9.find((x) => x.id === id) || defaultTab();
async function loadTab(ev, id) {
  const tb = tabById(id);
  if (!tb) return null;
  const state = ev.state || {};
  const model = await tb.load(ctxOf(ev, rootRoute));
  return { tab: tb.id, loaded: true, ...put(state, tabKey(tb.id), model, [keyOfRoute(ev.route, state)]) };
}
async function openRoute(ev, name, params, { push = true, force = false } = {}) {
  const r = routes9[name];
  if (!r) return { toast: "Pantalla no disponible", toastEn: "Screen not available" };
  const state = ev.state || {};
  const key = vmKey(name, params);
  let patch;
  if (!force && state.vm && state.vm[key] != null) patch = put(state, key, state.vm[key], [keyOfRoute(ev.route, state)]);
  else patch = put(state, key, await r.load(params || {}, ctxOf(ev, { name, params: params || {} })), [keyOfRoute(ev.route, state)]);
  return { state: { ...patch, err: null }, ...push ? { route: { push: name, params: params || {} } } : {} };
}
async function screen(ctx) {
  const state = ctx.state || {};
  const route = ctx.route || rootRoute;
  if (route.name !== "main") {
    const r = routes9[route.name];
    const vm2 = state.vm?.[vmKey(route.name, route.params)];
    const body2 = !r ? empty(["Pantalla no disponible", "Screen not available"]) : vm2 == null ? errorView(["Toca para recargar", "Tap to reload"]) : r.view(vm2, ctx);
    return scaffold(ctx, { body: body2, back: true });
  }
  const tb = tabById(state.tab);
  const tabList = tabs9.map((x) => ({ id: x.id, label: x.label, icon: x.icon }));
  const vm = tb ? state.vm?.[tabKey(tb.id)] : null;
  const body = !tb ? empty(["Sin contenido", "No content"]) : vm != null ? tb.view(vm, ctx) : state.err || state.loaded ? errorView(["No se pudo cargar", "Could not load"]) : skeleton();
  return scaffold(ctx, { body, tabs: tabList, currentTab: tb?.id });
}
var parseArg = (a) => {
  if (typeof a === "string" && /^[{[]/.test(a)) {
    try {
      return JSON.parse(a);
    } catch {
      return a;
    }
  }
  return a;
};
async function screenEvent(ev) {
  ev = { ...ev, arg: parseArg(ev.arg) };
  const state = ev.state || {};
  try {
    switch (ev.name) {
      case "open": {
        const args = ev.route?.args;
        const name = args?.route || (ev.route?.name !== "main" && routes9[ev.route?.name] ? ev.route.name : null);
        if (name) {
          const params = args?.route ? args.params : args?.params ?? ev.route.params ?? {};
          const tabAns = await loadTab(ev, state.tab).catch(() => null);
          const ans = await openRoute({ ...ev, state: { ...state, ...tabAns } }, name, params, { push: !!args?.route });
          if (!ans.state) return tabAns ? { ...ans, state: { ...tabAns, err: null } } : ans;
          return tabAns ? { ...ans, state: { ...ans.state, tab: tabAns.tab, loaded: true } } : ans;
        }
        const a = await loadTab(ev, state.tab);
        return a ? { state: { ...a, err: null } } : null;
      }
      case "tab": {
        const id = ev.arg ?? ev.value;
        const tb = tabById(id);
        if (!tb) return null;
        if (state.vm?.[tabKey(tb.id)] != null) return { state: { tab: tb.id, ...put(state, tabKey(tb.id), state.vm[tabKey(tb.id)]), err: null } };
        return { state: { ...await loadTab(ev, tb.id), err: null } };
      }
      case "nav":
        return await openRoute(ev, ev.arg?.route, ev.arg?.params);
      case "back":
        return { route: { pop: true } };
      case "more": {
        const a = ev.arg || {};
        if (a.tab) {
          const tb = tabById(a.tab);
          const key2 = tabKey(tb.id);
          if (!tb.more || state.vm?.[key2] == null) return null;
          return { state: put(state, key2, await tb.more(state.vm[key2], ctxOf(ev, rootRoute)), [key2]) };
        }
        const r = routes9[a.route];
        const key = vmKey(a.route, a.params);
        if (!r?.more || state.vm?.[key] == null) return null;
        return { state: put(state, key, await r.more(state.vm[key], a.params || {}, ctxOf(ev, { name: a.route, params: a.params || {} })), [key]) };
      }
      case "retry": {
        if (!ev.route || ev.route.name === "main") {
          const a = await loadTab(ev, state.tab);
          return a ? { state: { ...a, err: null } } : null;
        }
        return await openRoute(ev, ev.route.name, ev.route.params, { push: false, force: true });
      }
      default: {
        const h = events9[ev.name];
        return h ? await h(ev, ctxOf(ev)) : null;
      }
    }
  } catch (e) {
    return { ...failToast(), ...ev.name === "open" || ev.name === "retry" || ev.name === "tab" ? { state: { err: true } } : {} };
  }
}
export {
  browse,
  categories,
  episodes,
  home,
  meta,
  resolve,
  screen,
  screenEvent,
  widget
};
