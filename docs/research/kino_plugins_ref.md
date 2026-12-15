# Plugins Kino de referencia (informe del explorador, 2026-12-15)

## Rutas (copias más nuevas)
- kinotvapp/kino-plugins (docs/índice/store): C:\dev\kino-plugins-docs-work\_wt-kino-plugins-api39 (rama sync/api39)
- kinotvapp/kino-plugin-archive: C:\dev\kino-plugin-archive (main 1e986ea, v1.6.1, apiVersion 37) — MEJOR REFERENCIA
- kinotvapp/kino-plugin-own-server: C:\dev\kino-plugins-docs-work\_wt-kino-plugin-own-server-api39 (1.5.0/api7)
- xuper-plugin/kino-plugin-xuper: C:\dev\xuper\kino-plugin-xuper (3.1.21/api30, único con build esbuild)
- Kit suelto: C:\dev\kino-plugin-sdk (contract 39). Store: C:\dev\kino-plugin-store (1.0.10/api15)
- Análogo IMDb: C:\dev\kino-upload\kino-plugin-tmdb (catalogOnly + meta, api7)
- OJO: C:\dev\kino-upload\* y los main de C:\dev\kino-plugins-docs-work\ son viejos.

## Archive (JS ESM, un plugin.js de 1055 líneas, sin build)
Archivos: kino-plugin.json, plugin.js, icon.png, contract.json, kino.d.ts, GUIDE.md (>4000 l.), README.md,
ui.md + ui-img/*.png, LICENSE (Apache-2.0), NOTICE, fixtures/protocol/, sdk/*.mjs (run, validate, init,
kino-shim, kino-rank, contract, seal, screen, panel…), test/*.test.mjs; .gitignore de .kino-*.json.

Manifest: id archive-org, apiVersion 37, entry plugin.js, hosts ["archive.org","*.archive.org"],
capabilities [search, home, browse, episodes, resolve, download, screen, homeWidget],
screen {label, icon:"movie", menuOpens:"screen", opensFrom:["menu"]}, color, theme {accent,onAccent,background,surface},
icon, settings [{key,label,type:url|text,hint}…].

HTTP: kino.fetch(url) → r.ok / r.json() (plugin.js:40-44); solo hosts declarados (dominio + "*.").
No lanzar antes del primer await (:38-39, `await null;`). kino.log en try/catch (:21-29). kino.error("not_found", msg) (:387).

UI:
- search(query) :264-349 — query {q, originalTitle, altTitles, year, type}; kino.rank.shortQuery/filterRelevant/sortBySimilarity.
- toItem :50-61 → {id, ref, title, kind:"movie"|"series", year, poster, overview}
- home() :360-380 → [{id,title,ref,items}] (ref ⇒ tarjeta "Ver más")
- browse(ref,cursor) :383-392 → {items,next}
- Detalle lo pinta Kino; plugin da episodes(ref) :470, resolve(ref) :488-505 → {url,mime,subtitles,durationMs};
  desde pantalla propia: {go:{title:{ref,kind,id,title}}} / {go:{play}} (:581, :704, :717-718).
- Pantalla propia (api 14+, :507-518): screen(c) :938-944 (vista pura → mainView :838-891, allView :904-924,
  settingsView :927-936); screenEvent(ev) :949-1043 eventos open/tab/menu/search/all/filter/more/fav/openSettings/back
  → parche {state, ui, route, toast, menu}; estado ≤64 KB compacto (:571-579).
  Componentes: Scaffold(immersive), AppBar(mergeWithKinoBar), Stack+positioned, PageView (:731), titleRail (:740),
  titleGrid con onEndReached (:919), Chips, TabBar (TV, :858), TextField (:865), Skeleton, errorState/emptyState
  (:775-783), ListTile; nodo {type:"settings"} (:933); kino.storage.get/set (:646-654).
- widget() :1046-1055 (homeWidget). i18n tw(es,en) :538, text/textEn.

## TMDB (catalogOnly + meta) — C:\dev\kino-upload\kino-plugin-tmdb (712 l.)
Manifest: "catalogOnly": true, capabilities [search,home,browse,episodes,resolve,meta], categories, discoverable,
section, theme, settings tipos section/status/select.
Exports: home :359, browse :370, categories :380, section :404, search :420, episodes :522, resolve :575 (not_found),
meta :619, settingsStatus :700.
meta(query {type, ids:{imdb,tmdb…}, lang}) → {title, overview, poster, year, genres, runtimeMinutes,
ratings[{source:"imdb",…}], cast, episodes}; Kino lo usa solo para huecos de TMDB/AniList; plazo 6 s.
Docs: _wt-kino-plugins-api39\docs\test-locally.en.md:171-244; GUIDE.md "Catalog-only plugins" (:920),
"Describing other titles (meta)" (:3946).

## Probar / publicar
node sdk/run.mjs . <search|home|browse|episodes|resolve|meta|screen|screenEvent> …; node sdk/validate.mjs . --run <fn>;
node sdk/init.mjs ../mi-plugin --host example.com; node --test test/*.test.mjs. Flags --config, --record/--replay,
--device tv, KINO_META_FIXTURE. Node 18+, sin npm.
Publicar: repo GitHub público (no fork), kino-plugin.json + entry en raíz, manifest ≤16 KB, icono PNG ≤128 KB;
instalar con owner/repo[@tag]; store comunidad: topic kino-plugin + description; subir version semver;
cambiar hosts ⇒ re-aprobación; firma opcional sdk/seal.mjs; store propia con capacidad pluginStore.

## Versiones
Contrato apiVersion/maxApiVersion 39 (Kino 0.9.99; 37 = 0.9.96, 38-39 = 0.9.99; 39 añade capacidad codec).
Ningún plugin publicado declara 38/39. archive 37, xuper 30, store 15, tmdb 7, own-server 7.
meta y catalogOnly existen desde api 6.

## Git
kinotvapp/*: kinotvapp <332969319+kinotvapp@users.noreply.github.com>, remote git@github.com-kinotvapp:kinotvapp/<repo>.git
xuper: xuper-plugin <335105665+xuper-plugin@users.noreply.github.com>
