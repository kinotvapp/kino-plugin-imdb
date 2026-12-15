// Buscar tab: suggest() (fast, by prefix) + MainSearchQuery (rich); results are titles and people only.
import { op, suggest } from "../net.js";
import { edges, titleItem, personItem, imageUrl } from "../parse.js";
import { saveVm, tabKey, vmKey } from "./state.js";
import { titleGridView, personRow, empty } from "./ui.js";
import { slim, fat, slimPerson, fatPerson } from "./home.js";

// Suggestions also carry companies, lists, keywords...: keep only titles (tt) and people (nm).
export function splitSuggest(list) {
  const titles = [];
  const people = [];
  for (const s of list || []) {
    if (!s || !s.title) continue;
    if (/^tt\d+$/.test(s.id)) {
      titles.push({ id: s.id, title: s.title, kind: /series|episode|tv/i.test(s.kind || "") ? "series" : "movie", ...(s.year ? { year: s.year } : {}), ...(s.image ? { poster: imageUrl(s.image, 300) } : {}) });
    } else if (/^nm\d+$/.test(s.id)) {
      people.push({ id: s.id, name: s.title, ...(s.image ? { image: imageUrl(s.image, 300) } : {}) });
    }
  }
  return { titles, people };
}

const uniq = (xs) => { const seen = new Set(); return xs.filter((x) => !seen.has(x.id) && seen.add(x.id)); };

async function run(q) {
  const [sg, ms] = await Promise.allSettled([suggest(q), op("MainSearchQuery", { first: 20, options: { searchTerm: q }, knownForLimit: 1 })]);
  if (sg.status === "rejected" && ms.status === "rejected") throw ms.reason;
  const ents = ms.status === "fulfilled" ? edges(ms.value.mainSearch).map((n) => n.entity).filter(Boolean) : [];
  const s = sg.status === "fulfilled" ? splitSuggest(sg.value) : { titles: [], people: [] };
  const titles = ents.filter((e) => e.__typename === "Title").map(titleItem).filter(Boolean);
  const people = ents.filter((e) => e.__typename === "Name").map(personItem).filter(Boolean);
  return { q, titles: uniq([...titles, ...s.titles]).slice(0, 40).map(slim), people: uniq([...people, ...s.people]).slice(0, 20).map(slimPerson) };
}

const field = { type: "TextField", key: "q", labelText: "Buscar películas, series o personas", labelTextEn: "Search movies, series or people", onSubmitted: "searchSubmit" };

// Focus the field only when opened from the header button (pushed route), not on the root tab.
function view(vm, ctx) {
  const f = ctx?.route?.name === "search" ? { ...field, autofocus: true } : field;
  const out = [vm.q ? { ...f, value: vm.q } : f];
  if (vm.q && !vm.titles.length && !vm.people.length) out.push(empty(["Sin resultados", "No results"]));
  if (vm.people.length) out.push(personRow(["Personas", "People"], vm.people.map(fatPerson)));
  if (vm.titles.length) out.push(titleGridView(vm.titles.map(fat), { padded: false }));
  return { type: "Column", gap: 16, children: out };
}

export const tabs = [{ id: "search", label: ["Buscar", "Search"], order: 6, icon: "search", load: async () => ({ q: "", titles: [], people: [] }), view }];
// Pushed from the header search button on any screen; the tab and the route share the same view and event.
export const routes = { search: { load: async () => ({ q: "", titles: [], people: [] }), view } };
export const events = {
  async searchSubmit(ev) {
    const q = String(ev.value ?? ev.state?.inputs?.q ?? "").trim();
    if (q.length < 2) return null;
    const r = ev.route;
    const key = r?.name === "search" ? vmKey("search", {}) : tabKey("search");
    return { state: saveVm(ev.state, key, await run(q), [key]) };
  },
};
