// Screen router: root tabs + pushed routes, view models kept in `state` with LRU pruning. screen() is a pure view.
import * as home from "./home.js";
import * as rankings from "./rankings.js";
import * as explore from "./explore.js";
import * as search from "./search.js";
import * as news from "./news.js";
import * as cinemas from "./cinemas.js";
import * as title from "./title.js";
import * as titlemore from "./titlemore.js";
import * as person from "./person.js";
import * as media from "./media.js";
import * as personmore from "./personmore.js";
import * as ui from "./ui.js";
import { vmKey, tabKey, saveVm, setFirstTab } from "./state.js";

const MODS = [home, rankings, explore, search, news, cinemas, title, titlemore, person, personmore, media];

let tabs = [];
let routes = {};
let events = {};

function collect(mods) {
  tabs = mods.flatMap((m) => m.tabs || []).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  routes = Object.assign({}, ...mods.map((m) => m.routes || {}));
  events = Object.assign({}, ...mods.map((m) => m.events || {}));
  setFirstTab(tabs[0]?.id);
}
collect(MODS);

// Test hook: replace the feature modules with fakes ({tabs, routes, events}); no argument restores the real ones.
export function register(mod) {
  collect(mod ? [mod] : MODS);
}

const rootRoute = { name: "main", params: {} };
const keyOfRoute = (route, state) => {
  if (!route || route.name === "main") return tabKey(state.tab || tabs[0]?.id);
  return vmKey(route.name, route.params);
};

const put = saveVm;

const ctxOf = (ev, route) => ({
  device: ev.device, size: ev.size, lang: ev.lang, caps: ev.caps, insets: ev.insets,
  state: ev.state || {}, route: route || ev.route || rootRoute,
});

// A thrown error's own userMessage (already worded for the person) beats the generic text.
const failToast = (e) => (typeof e?.userMessage === "string" && e.userMessage
  ? { toast: e.userMessage }
  : { toast: "No se pudo cargar. Inténtalo de nuevo.", toastEn: "Could not load. Try again." });
const defaultTab = () => tabs[0];
const tabById = (id) => tabs.find((x) => x.id === id) || defaultTab();

// `started`: a promise of the tab's model whose request is already in flight (see the "open" event).
async function loadTab(ev, id, started) {
  const tb = tabById(id);
  if (!tb) return null;
  const state = ev.state || {};
  const model = await (started || tb.load(ctxOf(ev, rootRoute)));
  return { tab: tb.id, loaded: true, ...put(state, tabKey(tb.id), model, [keyOfRoute(ev.route, state)]) };
}

// Loads route `name` and answers with its vm in state plus a push (cached vm reused unless force).
async function openRoute(ev, name, params, { push = true, force = false, started } = {}) {
  const r = routes[name];
  if (!r) return { toast: "Pantalla no disponible", toastEn: "Screen not available" };
  const state = ev.state || {};
  const key = vmKey(name, params);
  let patch;
  if (!force && state.vm && state.vm[key] != null) {
    const cached = state.vm[key]; // reopening a route never resumes an inline trailer (false, not deleted: patches may deep-merge)
    patch = put(state, key, cached.playing ? { ...cached, playing: false } : cached, [keyOfRoute(ev.route, state)]);
  }
  else patch = put(state, key, await (started || r.load(params || {}, ctxOf(ev, { name, params: params || {} }))), [keyOfRoute(ev.route, state)]);
  return { state: { ...patch, err: null }, ...(push ? { route: { push: name, params: params || {} } } : {}) };
}

export async function screen(ctx) {
  const state = ctx.state || {};
  const route = ctx.route || rootRoute;
  if (route.name !== "main") {
    const r = routes[route.name];
    const vm = state.vm?.[vmKey(route.name, route.params)];
    const body = !r ? ui.empty(["Pantalla no disponible", "Screen not available"]) : vm == null ? ui.errorView(["Toca para recargar", "Tap to reload"]) : r.view(vm, ctx);
    return ui.scaffold(ctx, { title: vm != null && r?.title ? r.title(vm, ctx) : undefined, body, back: true, scrollId: vmKey(route.name, route.params), search: route.name !== "search" });
  }
  const tb = tabById(state.tab);
  const tabList = tabs.map((x) => ({ id: x.id, label: x.label, icon: x.icon }));
  const vm = tb ? state.vm?.[tabKey(tb.id)] : null;
  const body = !tb ? ui.empty(["Sin contenido", "No content"]) : vm != null ? tb.view(vm, ctx) : state.err || state.loaded ? ui.errorView(["No se pudo cargar", "Could not load"]) : ui.skeleton();
  return ui.scaffold(ctx, { body, tabs: tabList, currentTab: tb?.id, scrollId: tb ? tabKey(tb.id) : "main", search: tb?.id !== "search" });
}

// Core event args ({route, params} / {tab}) arrive as JSON strings (Kino args are strings); objects pass through.
const parseArg = (a) => {
  if (typeof a === "string" && /^[{[]/.test(a)) { try { return JSON.parse(a); } catch { return a; } }
  return a;
};

export async function screenEvent(ev) {
  ev = { ...ev, arg: parseArg(ev.arg) };
  const state = ev.state || {};
  try {
    switch (ev.name) {
      case "open": {
        const args = ev.route?.args;
        const name = args?.route || (ev.route?.name !== "main" && routes[ev.route?.name] ? ev.route.name : null);
        if (name) {
          const params = args?.route ? args.params : (args?.params ?? ev.route.params ?? {});
          // Also load the root tab so popping back never lands on an empty root (a failure there is not fatal).
          // Both requests start now and run in parallel; each is awaited (and its failure handled) below.
          const tb = tabById(state.tab);
          const tabP = tb ? (async () => tb.load(ctxOf(ev, rootRoute)))() : undefined;
          const r = routes[name];
          const routeP = r && !(state.vm?.[vmKey(name, params)] != null) ? (async () => r.load(params || {}, ctxOf(ev, { name, params: params || {} })))() : undefined;
          tabP?.catch(() => {});
          routeP?.catch(() => {});
          const tabAns = await loadTab(ev, state.tab, tabP).catch(() => null);
          const ans = await openRoute({ ...ev, state: { ...state, ...tabAns } }, name, params, { push: !!args?.route, started: routeP });
          if (!ans.state) return tabAns ? { ...ans, state: { ...tabAns, err: null } } : ans; // unknown route: keep the root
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
        return { state: { ...(await loadTab(ev, tb.id)), err: null } };
      }
      case "nav":
        return await openRoute(ev, ev.arg?.route, ev.arg?.params);
      case "back":
        return { route: { pop: true } };
      case "more": {
        const a = ev.arg || {};
        if (a.tab) {
          const tb = tabById(a.tab);
          const key = tabKey(tb.id);
          if (!tb.more || state.vm?.[key] == null) return null;
          return { state: put(state, key, await tb.more(state.vm[key], ctxOf(ev, rootRoute)), [key]) };
        }
        const r = routes[a.route];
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
        const h = events[ev.name];
        return h ? await h(ev, ctxOf(ev)) : null;
      }
    }
  } catch (e) {
    return { ...failToast(e), ...(ev.name === "open" || ev.name === "retry" || ev.name === "tab" ? { state: { err: true } } : {}) };
  }
}
