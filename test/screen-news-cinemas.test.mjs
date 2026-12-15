import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { setupKino } from "./helpers.mjs";

const REAL_NOW = Date.now;
Date.now = () => Date.UTC(2026, 11, 15, 12); // fixed day: the fixture tape is keyed by request body (dates)
const base = await setupKino({ fixture: "screen-news-cinemas", config: { postalCode: "10001", country: "US" } });
let fetches = 0;
let noPostal = false;
const kino = { ...base, fetch: (...a) => { fetches++; return base.fetch(...a); }, config: { ...base.config, get: (k) => (noPostal && k === "postalCode" ? "" : base.config.get(k)) } };
globalThis.kino = kino;
const { screen, screenEvent } = await import("../src/screen/index.js");
const news = await import("../src/screen/news.js");
const cinemas = await import("../src/screen/cinemas.js");

const ctxOf = (device, extra = {}) => ({ device, size: { widthClass: "compact" }, lang: "es", caps: ["immersive", "focusDetails"], insets: {}, state: {}, route: { name: "main", params: {} }, ...extra });
const ok = (node) => {
  const r = checkScreenTree(node, "es", undefined, { apiVersion: 39 });
  assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped));
  assert.ok(r.tree);
};
const both = (view, vm) => ["phone", "tv"].forEach((d) => ok(view(vm, ctxOf(d))));

test("Noticias: >=5 articulos, valida, pagina y cambia de categoria", async () => {
  const tab = news.tabs[0];
  const vm = await tab.load(ctxOf("phone"));
  assert.ok(vm.items.length >= 5);
  both(tab.view, vm);
  assert.ok(vm.after);
  const more = await tab.more(vm, ctxOf("phone"));
  assert.ok(more.items.length > vm.items.length);
  const ans = await screenEvent({ name: "newsCategory", arg: "MOVIE", state: { tab: "news" }, device: "phone", lang: "es" });
  const key = Object.keys(ans.state.vm).find((k) => ans.state.vm[k]);
  assert.equal(ans.state.vm[key].cat, "MOVIE");
});

test("article: texto y boton de fuente", async () => {
  const list = await news.tabs[0].load(ctxOf("phone"));
  const vm = await news.routes.article.load({ id: list.items[0].id });
  assert.ok(vm.blocks.length && vm.blocks.every((b) => b && b.length <= 2000));
  assert.match(vm.href, /^https:\/\//);
  both(news.routes.article.view, vm);
  assert.ok(JSON.stringify(news.routes.article.view(vm, ctxOf("phone"))).includes('"url"'));
});

test("Cines sin codigo postal: sin red, con ajustes", async () => {
  noPostal = true;
  fetches = 0;
  const vm = await cinemas.tabs[0].load(ctxOf("phone"));
  noPostal = false;
  assert.equal(fetches, 0);
  assert.equal(vm.need, true);
  both(cinemas.tabs[0].view, vm);
  assert.ok(JSON.stringify(cinemas.tabs[0].view(vm, ctxOf("phone"))).includes('"settings"'));
});

test("Cines con codigo: salas, funciones del cine y de la pelicula", async () => {
  const vm = await cinemas.tabs[0].load(ctxOf("phone"));
  assert.ok(vm.theaters.length >= 1);
  both(cinemas.tabs[0].view, vm);
  const t = await cinemas.routes.theater.load({ id: vm.theaters[0].id });
  assert.ok(t.movies.length >= 1 && t.movies.every((m) => m.times));
  both(cinemas.routes.theater.view, t);
  const st = await cinemas.routes.showtimes.load({ titleId: t.movies[0].id });
  assert.ok(st.cinemas.length >= 1);
  both(cinemas.routes.showtimes.view, st);
});

test("horarios agrupados por día con etiqueta corta (es/en)", async () => {
  const vm = await cinemas.tabs[0].load(ctxOf("phone"));
  const t = await cinemas.routes.theater.load({ id: vm.theaters[0].id });
  const es = await cinemas.routes.showtimes.load({ titleId: t.movies[0].id }, { lang: "es" });
  assert.equal(es.cinemas[0].times, "Hoy — Estándar: 10:00 AM, 4:50 PM | Mañana — Estándar: 1:15 PM");
  const en = await cinemas.routes.showtimes.load({ titleId: t.movies[0].id }, { lang: "en" });
  assert.match(en.cinemas[0].times, /^Today — .* \| Tomorrow — Estándar: 1:15 PM$/);
  assert.ok(es.cinemas.every((c) => c.times.length <= 500));
});

test("showtimes y theater sin codigo postal: sin red", async () => {
  noPostal = true;
  fetches = 0;
  const st = await cinemas.routes.showtimes.load({ titleId: "tt0133093" });
  const th = await cinemas.routes.theater.load({ id: "ci0011588" });
  noPostal = false;
  assert.equal(fetches, 0);
  assert.ok(st.need && th.need);
  both(cinemas.routes.showtimes.view, st);
  both(cinemas.routes.theater.view, th);
});

test("cinemasSaved refresca la pestana y la ruta actual", async () => {
  const tab = await cinemas.tabs[0].load(ctxOf("phone"));
  const t = await cinemas.routes.theater.load({ id: tab.theaters[0].id });
  const titleId = t.movies[0].id;
  const { vmKey, tabKey } = await import("../src/screen/state.js");
  const stale = { tab: "cinemas", vm: { [tabKey("cinemas")]: { need: true, theaters: [] }, [vmKey("showtimes", { titleId })]: { need: true, title: "", cinemas: [] } } };
  const ans = await screenEvent({ name: "cinemasSaved", state: stale, device: "phone", lang: "es", route: { name: "showtimes", params: { titleId } } });
  assert.ok(ans.state.vm[tabKey("cinemas")].theaters.length >= 1);
  const rv = ans.state.vm[vmKey("showtimes", { titleId })];
  assert.ok(!rv.need && rv.cinemas.length >= 1);
});

test("newsCategory con arg invalido cae a TOP", async () => {
  const ans = await screenEvent({ name: "newsCategory", arg: "NOPE", state: { tab: "news" }, device: "phone", lang: "es" });
  assert.ok(Object.values(ans.state.vm).some((v) => v && v.cat === "TOP"));
});

test("tab de Noticias en el router valida", async () => {
  const ctx = ctxOf("phone");
  const ans = await screenEvent({ name: "tab", arg: "news", state: {}, device: "phone", route: ctx.route });
  ok(await screen({ ...ctx, state: ans.state }));
});

test.after(() => { Date.now = REAL_NOW; });
