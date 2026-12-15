// Cines tab (nearby theaters from the postalCode/country settings) + theater and showtimes routes.
import { op, cached } from "../net.js";
import { edges } from "../parse.js";
import { saveVm, tabKey } from "./index.js";
import { navTap, entryList, empty, textBlock } from "./ui.js";

const RADIUS = 20000;
const DAY = 86400000;
const s = (v) => (v == null ? "" : String(v));

const place = () => {
  const postalCode = s(kino.config.get("postalCode")).trim();
  return { postalCode, country: s(kino.config.get("country")) || "US" };
};
const location = (p) => ({ postalCode: { postalCode: p.postalCode, country: p.country }, radiusInMeters: RADIUS });
const iso = (ms) => new Date(ms).toISOString().slice(0, 10) + "T00:00:00Z";
const range = (days) => { const t = Date.now(); return { startTime: iso(t), endTime: iso(t + days * DAY) }; };

const km = (m) => (m ? (m / 1000).toFixed(1) + " km" : "");

async function loadTheaters() {
  const p = place();
  if (!p.postalCode) return { need: true, theaters: [] };
  const loc = location(p);
  const theaters = await cached(`imdb.cin.${p.country}.${p.postalCode}`, 3600e3, async () => {
    const d = await op("NearbyTheatersQuery", { filter: { location: loc }, location: loc, limit: 20 });
    return edges(d?.nearbyCinemas).filter((c) => c.id).map((c) => ({
      id: c.id, name: s(c.name?.text).slice(0, 100), addr: s(c.location?.text).slice(0, 120), dist: km(c.distanceToCinema?.distanceInMeters),
    }));
  });
  return { need: false, theaters };
}

// "2D: 7:00 PM, 9:30 PM · IMAX: ..." from showtimesByScreeningType
function shows(byType) {
  return (byType || []).map((g) => {
    const times = (g?.showtimes || []).map((t) => s(t?.screeningStart?.text || t?.screeningStart?.dateTime?.slice(11, 16))).filter(Boolean);
    if (!times.length) return "";
    const label = s(g.screeningType?.text);
    return (label ? label + ": " : "") + times.join(", ");
  }).filter(Boolean).join(" · ").slice(0, 500);
}

const view = (vm) => {
  if (vm.need) {
    return {
      type: "Column", gap: 12, children: [
        textBlock(["Cines cercanos", "Nearby cinemas"], ["Escribe tu código postal para ver las salas cercanas y sus horarios.", "Enter your postal code to see nearby cinemas and showtimes."]),
        { type: "settings", keys: ["postalCode", "country"], onSaved: "cinemasSaved" },
      ],
    };
  }
  if (!vm.theaters.length) return empty(["No hay salas cerca de ese código postal", "No cinemas near that postal code"]);
  return entryList(vm.theaters.map((c) => ({
    title: c.name, subtitle: [c.addr, c.dist].filter(Boolean).join(" · "), onTap: navTap("theater", { id: c.id }),
  })));
};

export const tabs = [{ id: "cinemas", label: ["Cines", "Cinemas"], order: 4, icon: "tv", load: loadTheaters, view }];

export const routes = {
  theater: {
    load: async (params) => {
      const p = place();
      const d = await op("ShowtimesByTheaterQuery", {
        cinemaId: s(params.id), ...range(1), location: location(p), first: 20, fetchCinema: true, isLoggedIn: false,
      });
      const c = d?.cinema || {};
      const movies = edges(d?.advancedTitleSearch).map((n) => {
        const t = n.title || {};
        const title = (t.ignoreUseGetUserPreferredTitleTxt || t.ignoreUseGetUserPreferredTitleOrig)?.text;
        const times = shows(edges(t.cinemaShowtimesByScreeningType).flatMap((e) => e.showtimesByScreeningType || []));
        return t.id && title && times ? { id: t.id, title: title.slice(0, 120), year: t.releaseYear?.year, times } : null;
      }).filter(Boolean);
      return { name: s(c.name?.text), addr: s(c.location?.text), phone: s(c.contactDetails?.phoneNumber), movies };
    },
    view: (vm) => ({
      type: "Column", gap: 12, children: [
        { type: "Text", text: vm.name || "Cine", style: "h2" },
        ...(vm.addr || vm.phone ? [{ type: "Text", text: [vm.addr, vm.phone].filter(Boolean).join(" · "), style: "caption" }] : []),
        vm.movies.length
          ? entryList(vm.movies.map((m) => ({ title: m.title + (m.year ? ` (${m.year})` : ""), subtitle: m.times, onTap: navTap("title", { id: m.id }) })))
          : empty(["Sin funciones hoy", "No showtimes today"]),
      ],
    }),
  },
  showtimes: {
    load: async (params) => {
      const p = place();
      if (!p.postalCode) return { need: true, title: "", cinemas: [] };
      const d = await op("ShowtimesByTitleQuery", {
        titleId: s(params.titleId), ...range(7), location: location(p), first: 20, fetchTitle: true, isLoggedIn: false,
      });
      const t = d?.title || {};
      const cinemas = edges(t.cinemaShowtimesByScreeningType).map((n) => {
        const times = shows(n.showtimesByScreeningType);
        return n.cinema?.id && times ? { id: n.cinema.id, name: s(n.cinema.name?.text).slice(0, 100), dist: km(n.cinema.distanceToCinema?.distanceInMeters), times } : null;
      }).filter(Boolean);
      return { need: !p.postalCode, title: s((t.ignoreUseGetUserPreferredTitleTxt || t.ignoreUseGetUserPreferredTitleOrig)?.text), cinemas };
    },
    view: (vm) => (vm.need ? view({ need: true }) : {
      type: "Column", gap: 12, children: [
        ...(vm.title ? [{ type: "Text", text: vm.title, style: "h2" }] : []),
        vm.cinemas.length
          ? entryList(vm.cinemas.map((c) => ({ title: c.name + (c.dist ? ` · ${c.dist}` : ""), subtitle: c.times, onTap: navTap("theater", { id: c.id }) })))
          : empty(["Sin funciones cerca", "No showtimes nearby"]),
      ],
    }),
  },
};

export const events = {
  cinemasSaved: async (ev) => ({ state: saveVm(ev.state, tabKey("cinemas"), await loadTheaters()) }),
};
