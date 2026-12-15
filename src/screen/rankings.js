// Rankings tab: one chip per chart; the chart's first page lives in the vm, "Ver más" opens the lazy grid.
import { fetchRow } from "../catalog.js";
import { op, cached } from "../net.js";
import { edges, personItem } from "../parse.js";
import { saveVm, tabKey } from "./index.js";
import { chipsBar, titleRow, personRow, button, navTap } from "./ui.js";
import { slim, fat, slimPerson, fatPerson } from "./home.js";

const CHIPS = [
  { id: "top250movies", label: ["Top 250 películas", "Top 250 movies"] },
  { id: "top250tv", label: ["Top 250 series", "Top 250 series"] },
  { id: "popularmovies", label: ["Películas populares", "Popular movies"] },
  { id: "populartv", label: ["Series populares", "Popular series"] },
  { id: "boxoffice", label: ["Taquilla", "Box office"] },
  { id: "people", label: ["Personas populares", "Popular people"] },
];
const MAX = 50;

async function loadSel(sel) {
  if (sel === "people") {
    const people = await cached("imdb.list.meter.names", 30 * 60 * 1000, async () => edges((await op("TopMeterNamesQuery", { first: 50 })).topMeterNames)
      .map((n) => { const p = personItem(n); return p && { ...p, subtitle: n.meterRank?.currentRank ? "#" + n.meterRank.currentRank : undefined }; }).filter(Boolean).map(slimPerson));
    return { sel, people };
  }
  const r = await fetchRow(sel);
  return { sel, items: r.items.slice(0, MAX).map(slim) };
}

const load = () => loadSel("top250movies");

function view(vm) {
  const chips = chipsBar(CHIPS, vm.sel, "rankingsPick");
  const label = CHIPS.find((c) => c.id === vm.sel)?.label || ["", ""];
  const list = vm.people
    ? personRow(label, vm.people.map(fatPerson))
    : { type: "Column", gap: 8, children: [titleRow(label, vm.items.map(fat)), button(["Ver más", "More"], navTap("grid", { rowId: vm.sel }))] };
  return { type: "Column", gap: 16, children: [chips, list] };
}

export const tabs = [{ id: "rankings", label: ["Rankings", "Rankings"], order: 2, icon: "star", load, view }];
export const routes = {};
export const events = {
  async rankingsPick(ev) {
    const sel = String(ev.value ?? ev.arg ?? "");
    if (!CHIPS.some((c) => c.id === sel)) return null;
    return { state: saveVm(ev.state, tabKey("rankings"), await loadSel(sel)) };
  },
};
