// Person sub-screens: quotes, salaries, family and other works. Cursor lists page with "more" (appendUnique, capped to keep the vm small).
import { op } from "../net.js";
import { edges } from "../parse.js";
import { appendUnique } from "./state.js";
import { navTap, tap, button, empty } from "./ui.js";
import { str, cut, factCard, sectionTitle } from "./blocks.js";

export const tabs = [];
export const events = {};

const PAGE = 20;
const OPTS = { timeoutMs: 9000 };
const col = (children) => ({ type: "Column", gap: 16, children });
const plain = (md) => str(md).replace(/\[link=\w+\](.*?)\[\/link\]/g, "$1");

// A cursor-paged list: `fetch(id, after)` -> connection; `map(node)` -> {id, ...} | null; `cap` keeps the vm under ~10 KB.
function paged({ fetch, map, cap, none, row, wrap }) {
  const page = async (id, after) => {
    const c = await fetch(id, after);
    return { items: edges(c).map(map).filter(Boolean), after: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null, total: c?.total };
  };
  const route = (name) => ({
    load: async ({ id }) => { const p = await page(id); return { id, ...p, ...(p.items.length >= cap ? { after: null } : {}) }; },
    more: async (vm, { id }) => {
      if (!vm.after) return vm;
      const p = await page(id, vm.after);
      const r = appendUnique(vm.items, p.items, cap);
      return { ...vm, items: r.items, after: r.capped ? null : p.after };
    },
    view: (vm, ctx) => {
      if (!vm.items.length) return empty(none);
      const body = wrap(vm.items.map(row));
      return col([body, ...(vm.after ? [button(["Más", "More"], tap("more", { route: name, params: { id: vm.id } }))] : [])]);
    },
  });
  return route;
}

const quotes = paged({
  fetch: async (id, after) => (await op("NameQuotesQuery", { nconst: id, limit: PAGE, after: after || "" }, OPTS))?.name?.quotes,
  map: (n) => { const t = cut(n.text?.plainText, 220); return n.id && t ? { id: n.id, t } : null; },
  cap: 40, none: ["Sin frases", "No quotes"],
  row: (q) => factCard(q.t, "q-" + q.id),
  wrap: (c) => col(c),
});

const LINK = /\[link=(tt\d+)\](.*?)\[\/link\]/;
const salaries = paged({
  fetch: async (id, after) => (await op("NameSalariesQuery", { nconst: id, first: PAGE, ...(after ? { after } : {}) }, OPTS))?.name?.titleSalaries,
  map: (n) => {
    const p = n.displayableProperty;
    const m = LINK.exec(str(p?.key?.expandedMarkdown));
    const amount = cut(p?.value?.plainText, 90);
    const t = cut(m ? m[2] : plain(p?.key?.expandedMarkdown), 80);
    return t && amount ? { id: (m ? m[1] : t) + ":" + amount, t, a: amount, ...(m ? { tid: m[1] } : {}) } : null;
  },
  cap: 60, none: ["Sin salarios", "No salaries"],
  row: (s, i) => ({ type: "ListTile", key: "sal-" + i, title: s.a, subtitle: s.t, ...(s.tid ? { onTap: navTap("title", { id: s.tid }) } : {}) }),
  wrap: (c) => ({ type: "Column", children: c }),
});

const works = paged({
  fetch: async (id, after) => (await op("NameOtherWorksQuery", { id, first: PAGE, ...(after ? { after } : {}) }, OPTS))?.name?.otherWorks,
  map: (n) => { const t = cut(plain(n.text?.expandedMarkdown), 220); return t ? { id: t, t } : null; },
  cap: 40, none: ["Sin otros trabajos", "No other works"],
  row: (w, i) => factCard(w.t, "ow-" + i),
  wrap: (c) => col(c),
});

// ---- family: parents, children, others (siblings and the rest); spouses live in the biography ----
const GROUPS = [
  { type: "PARENTS", label: ["Padres", "Parents"] },
  { type: "CHILDREN", label: ["Hijos", "Children"] },
  { type: "OTHERS", label: ["Otros familiares", "Other relatives"] },
];
const REL = { sibling_is: ["Hermano/a", "Sibling"], half_sibling_is: ["Medio hermano/a", "Half sibling"], parent_is: ["Padre/madre", "Parent"], child_is: ["Hijo/a", "Child"] };

async function loadFamily({ id }) {
  const res = await Promise.all(GROUPS.map((g) => op("NameRelationsQuery", { id, first: PAGE, relationshipTypes: g.type }, OPTS).catch(() => null)));
  const seen = new Set();
  const groups = res.map((d, gi) => ({
    k: gi,
    items: edges(d?.name?.relations).map((n) => {
      const nm = n.relationName?.name;
      const name = cut(nm?.nameText?.text || n.relationName?.nameText, 80);
      const rid = n.relationshipType?.id;
      if (!name || /^has_no_/.test(rid || "")) return null;
      return { n: name, ...(/^nm\d+$/.test(nm?.id || "") ? { id: nm.id } : {}), r: rid, rt: cut(n.relationshipType?.text, 40) };
    }).filter((x) => x && !seen.has(x.id || x.n) && seen.add(x.id || x.n)),
  })).filter((g) => g.items.length);
  return { id, groups };
}

const family = {
  load: loadFamily,
  view: (vm, ctx) => {
    if (!vm.groups.length) return empty(["Sin datos de familia", "No family data"]);
    const en = ctx?.lang === "en";
    return col(vm.groups.flatMap((g) => [
      sectionTitle(GROUPS[g.k].label),
      { type: "Column", children: g.items.map((p, i) => ({
        type: "ListTile", key: `fam-${g.k}-${i}`, title: p.n, subtitle: REL[p.r] ? REL[p.r][en ? 1 : 0] : p.rt,
        ...(p.id ? { onTap: navTap("person", { id: p.id }) } : {}),
      })) },
    ]));
  },
};

export const routes = {
  personQuotes: quotes("personQuotes"),
  personSalaries: salaries("personSalaries"),
  personFamily: family,
  personOtherWorks: works("personOtherWorks"),
};
