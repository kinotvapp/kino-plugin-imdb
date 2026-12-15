// View-model bookkeeping shared by the router and the feature modules (kept apart from index.js to avoid import cycles).
const STATE_LIMIT = 48 * 1024; // hard cap is 64 KB; leave room for Kino's own inputs/ui keys

let firstTab = "";
// The router tells us the default tab id (state.tab is unset until the first load).
export const setFirstTab = (id) => { firstTab = id || ""; };

const sortKeys = (v) => (Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object"
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v);
export const vmKey = (route, params) => route + ":" + JSON.stringify(sortKeys(params || {}));

export const tabKey = (id) => vmKey("main:" + id, {});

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
  const tk = state.tab || firstTab ? tabKey(state.tab || firstTab) : "";
  return pruneState({ ...state, vm, order }, [key, tk, ...keepKeys]);
}


export const MAX_PAGED = 200; // paged lists stop here so the vm stays well under the state cap

/** Appends a page to `items` without repeated ids, up to `cap`. `capped` tells the caller to stop paging. */
export function appendUnique(items, page, cap = MAX_PAGED) {
  const seen = new Set(items.map((i) => i.id));
  const all = items.concat(page.filter((i) => !seen.has(i.id) && seen.add(i.id)));
  return { items: all.slice(0, cap), capped: all.length >= cap };
}
