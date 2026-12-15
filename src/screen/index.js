// Screen router: root tabs + pushed routes, view models kept in `state` with LRU pruning. screen() is a pure view.
import * as home from "./home.js";
import * as rankings from "./rankings.js";
import * as search from "./search.js";
import * as news from "./news.js";
import * as cinemas from "./cinemas.js";
import * as title from "./title.js";
import * as person from "./person.js";
import * as media from "./media.js";
import * as ui from "./ui.js";

const MODS = [home, rankings, search, news, cinemas, title, person, media];
const STATE_LIMIT = 48 * 1024; // hard cap is 64 KB; leave room for Kino's own inputs/ui keys

let tabs = [];
let routes = {};
let events = {};

function collect(mods) {
  tabs = mods.flatMap((m) => m.tabs || []).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  routes = Object.assign({}, ...mods.map((m) => m.routes || {}));
  events = Object.assign({}, ...mods.map((m) => m.events || {}));
}
collect(MODS);

// Test hook: replace the feature modules with fakes ({tabs, routes, events}); no argument restores the real ones.
export function register(mod) {
  collect(mod ? [mod] : MODS);
}

const sortKeys = (v) => (Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object"
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v);
export const vmKey = (route, params) => route + ":" + JSON.stringify(sortKeys(params || {}));

export const tabKey = (id) => vmKey("main:" + id, {});
const rootRoute = { name: "main", params: {} };
const keyOfRoute = (route, state) => {
  if (!route || route.name === "main") return tabKey(state.tab || tabs[0]?.id);
  return vmKey(route.name, route.params);
};

/**
 * Drops the oldest view models (state.order is LRU, last = newest) until the whole state is <= 48 KB, never those in
 * keepKeys. Returns a patch {vm, order}: a state patch merges key by key, so `vm` is sent whole, with null for the
 * ones removed (null deletes in a deep merge; in a shallow one the whole object replaces the old).
 */
export function pruneState(state, keepKeys = []) {
  const vm = {};
  for (const [k, v] of Object.entries(state.vm || {})) if (v != null) vm[k] = v;
  const order = (state.order || []).filter((k) => vm[k] != null);
  for (const k of Object.keys(vm)) if (!order.includes(k)) order.unshift(k);
  const removed = [];
  while (JSON.stringify({ ...state, vm, order }).length > STATE_LIMIT) {
    const i = order.findIndex((k) => !keepKeys.includes(k));
    if (i < 0) break;
    const [k] = order.splice(i, 1);
    delete vm[k];
    removed.push(k);
  }
  for (const k of removed) vm[k] = null;
  return { vm, order };
}

/**
 * State patch that stores `model` under `key` as the newest entry and prunes older ones. Always keeps `key`, the current
 * tab's vm and keepKeys (pass the current route's key). Feature events answer `{state: saveVm(ev.state, key, vm)}`.
 */
export function saveVm(state, key, model, keepKeys = []) {
  state = state || {};
  const vm = { ...(state.vm || {}), [key]: model };
  const order = (state.order || []).filter((k) => k !== key).concat(key);
  const tk = tabs.length ? tabKey(state.tab || tabs[0].id) : "";
  return pruneState({ ...state, vm, order }, [key, tk, ...keepKeys]);
}
const put = saveVm;

const ctxOf = (ev, route) => ({
  device: ev.device, size: ev.size, lang: ev.lang, caps: ev.caps, insets: ev.insets,
  state: ev.state || {}, route: route || ev.route || rootRoute,
});

const failToast = () => ({ toast: "No se pudo cargar. Inténtalo de nuevo.", toastEn: "Could not load. Try again." });
const defaultTab = () => tabs[0];
const tabById = (id) => tabs.find((x) => x.id === id) || defaultTab();

async function loadTab(ev, id) {
  const tb = tabById(id);
  if (!tb) return null;
  const state = ev.state || {};
  const model = await tb.load(ctxOf(ev, rootRoute));
  return { tab: tb.id, loaded: true, ...put(state, tabKey(tb.id), model, [keyOfRoute(ev.route, state)]) };
}

// Loads route `name` and answers with its vm in state plus a push (cached vm reused unless force).
async function openRoute(ev, name, params, { push = true, force = false } = {}) {
  const r = routes[name];
  if (!r) return { toast: "Pantalla no disponible", toastEn: "Screen not available" };
  const state = ev.state || {};
  const key = vmKey(name, params);
  let patch;
  if (!force && state.vm && state.vm[key] != null) patch = put(state, key, state.vm[key], [keyOfRoute(ev.route, state)]);
  else patch = put(state, key, await r.load(params || {}, ctxOf(ev, { name, params: params || {} })), [keyOfRoute(ev.route, state)]);
  return { state: { ...patch, err: null }, ...(push ? { route: { push: name, params: params || {} } } : {}) };
}

export async function screen(ctx) {
  const state = ctx.state || {};
  const route = ctx.route || rootRoute;
  if (route.name !== "main") {
    const r = routes[route.name];
    const vm = state.vm?.[vmKey(route.name, route.params)];
    const body = !r ? ui.empty(["Pantalla no disponible", "Screen not available"]) : vm == null ? ui.errorView(["Toca para recargar", "Tap to reload"]) : r.view(vm, ctx);
    return ui.scaffold(ctx, { body, back: true });
  }
  const tb = tabById(state.tab);
  const tabList = tabs.map((x) => ({ id: x.id, label: x.label, icon: x.icon }));
  const vm = tb ? state.vm?.[tabKey(tb.id)] : null;
  const body = !tb ? ui.empty(["Sin contenido", "No content"]) : vm != null ? tb.view(vm, ctx) : state.err || state.loaded ? ui.errorView(["No se pudo cargar", "Could not load"]) : ui.skeleton();
  return ui.scaffold(ctx, { body, tabs: tabList, currentTab: tb?.id });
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
          const tabAns = await loadTab(ev, state.tab).catch(() => null);
          const ans = await openRoute({ ...ev, state: { ...state, ...tabAns } }, name, params, { push: !!args?.route });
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
    return { ...failToast(), ...(ev.name === "open" || ev.name === "retry" || ev.name === "tab" ? { state: { err: true } } : {}) };
  }
}
