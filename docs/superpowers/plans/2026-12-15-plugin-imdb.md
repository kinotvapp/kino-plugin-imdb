# Plugin IMDb para Kino — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un plugin de Kino (apiVersion 39) que porta el cliente Python de IMDb: superficies nativas (Inicio, Ver más, Categorías, episodios, `meta`, widget), tráileres reproducibles y una pantalla propia completa (Inicio, Rankings, Noticias, Cines, Buscar, ficha de título, persona, galería, videos) que se adapta a teléfono y TV.

**Architecture:** Fuente ES en `src/` empaquetada con esbuild a un solo `plugin.js`. Una capa de red (`net.js`) habla con `caching.graphql.imdb.com` usando el catálogo de 212 consultas del Python; mapeadores puros (`parse.js`) convierten respuestas en ítems de Kino; módulos por superficie (`catalog.js`, `meta.js`, `video.js`) y una pantalla con un enrutador (`screen/index.js`) más módulos de funcionalidad que registran pestañas y rutas con un contrato fijo.

**Tech Stack:** JavaScript ESM sobre QuickJS (Kino), Node 24 + `node --test` para pruebas, esbuild ^0.21 y jszip ^3.10 como dependencias de desarrollo, kit del SDK de Kino (contrato 39) copiado de `C:\dev\kino-plugin-sdk`.

**Spec:** `docs/superpowers/specs/2026-12-15-plugin-imdb-design.md` (léelo entero antes de empezar cualquier tarea).

## Global Constraints

- Repo: `C:\dev\kino-plugin-imdb`. Commits locales como `lordmacu <10134930+lordmacu@users.noreply.github.com>` (ya configurado en el repo). Nunca push. **Nunca** línea `Co-Authored-By` en los mensajes.
- Manifest: `id: "imdb"`, `name: "IMDb"`, `apiVersion: 39`, `entry: "plugin.js"`, `color: "#F5C518"`.
- `hosts`: `caching.graphql.imdb.com`, `v3.sg.media-imdb.com`, `imdb-video.media-imdb.com`.
- `capabilities`: `home`, `browse`, `episodes`, `resolve`, `meta`, `screen`, `homeWidget`, `storageLarge`. **Nunca** `search` ni `catalogOnly`.
- Runtime QuickJS: sin `setTimeout`, `fetch` global, `Buffer`, `require`, `Intl`; nada de red en el nivel superior del módulo; solo `kino.fetch`.
- Plazos: `meta` ≤6 s, el resto ≤20 s por llamada; ≤60 peticiones por llamada; `kino.fetch` con `timeoutMs` ≤ 15000.
- Pantalla: `screen()` es vista pura sin red; estado ≤64 KB (objetivo ≤48 KB); ≤600 nodos; ≤60 títulos por fila/grilla dentro de un scroll.
- Cabeceras GraphQL (del Python): `x-imdb-client-name: imdb-app-android`, `x-imdb-client-version: 9.3.8.109380300`, `x-imdb-user-language` (`es-ES`/`en-US` según ajuste o `kino.lang`), `x-imdb-user-country` (ajuste `country`, por defecto `US`), `content-type: application/json`, `x-amzn-sessionid` aleatorio `NNN-NNNNNNN-NNNNNNN` persistido en `kino.storage`.
- Mensajes a la persona (`userMessage`): español, ≤160 caracteres, sin enlaces. Textos de UI con pareja es/en (`text`/`textEn`, `title`/`titleEn`).
- Sin secretos. Si apareciera uno: sellarlo con `node sdk/seal.mjs` (ver spec §6), nunca en código ni logs.
- Refs: título `title:tt…`, episodio `episode:tt…`, video `video:vi…`, fila `row:<rowId>`.
- Cada tarea termina con `npm test` en verde, `npm run build` sin errores y `node sdk/validate.mjs .` sin errores nuevos.

## Review Focus

1. Títulos incompletos (sin póster, sin nota, sin año: próximos estrenos, títulos raros) → el ítem sale válido omitiendo los campos ausentes, nunca `undefined`/`null` en campos que Kino valida. Test en Task 2.
2. IMDb lento, caído o con error GraphQL sin datos → `kino.error("unavailable", …, {userMessage:"IMDb no respondió. Prueba de nuevo en un momento."})`; con datos parciales (p. ej. `userRating` FORBIDDEN) se usan los datos. Test en Task 1.
3. Navegación profunda en la pantalla (título → persona → título → …, 15 saltos) → el estado nunca pasa de 48 KB y Atrás sigue mostrando datos o vuelve a cargarlos. Test en Task 6.
4. Título sin tráiler, o URL de video firmada que caduca → la ficha oculta "Ver tráiler"; `resolve` elige el MP4 de mayor calidad ≤1080p y pone `expiresInSeconds` a partir del `Expires` de la URL. Tests en Task 5 y Task 9.
5. Cines sin código postal configurado → la pestaña muestra cómo configurarlo (botón a ajustes), sin llamar a IMDb. Test en Task 8.

---

## Olas de ejecución (paralelismo)

- **Ola 0 (secuencial):** Task 1 → Task 2.
- **Ola 1 (paralelo):** Task 3, Task 4, Task 5, Task 6.
- **Ola 2 (paralelo, tras Task 6 y Task 3):** Task 7, Task 8, Task 9, Task 10, Task 11.
- **Ola 3:** Task 12 (integración y dispositivo, la lleva el líder).

Cada tarea toca solo sus archivos. Los stubs de Task 1 garantizan que todas las importaciones existan desde el principio.

---

### Task 1: Base del proyecto, capa de red y arnés de pruebas

**Files:**
- Create: `package.json`, `kino-plugin.json`, `tools/sync-data.mjs`, `tools/pack.mjs`
- Create (copiar): `sdk/` (carpeta `sdk` completa), `contract.json`, `kino.d.ts` desde `C:\dev\kino-plugin-sdk`
- Create (generados por `tools/sync-data.mjs`): `src/data/operations.js`, `src/data/examples.js`
- Create: `src/plugin.js`, `src/i18n.js`, `src/net.js`
- Create (stubs, cada uno lo reemplaza su tarea): `src/parse.js`, `src/catalog.js`, `src/meta.js`, `src/video.js`, `src/screen/index.js`, `src/screen/ui.js`, `src/screen/home.js`, `src/screen/rankings.js`, `src/screen/search.js`, `src/screen/news.js`, `src/screen/cinemas.js`, `src/screen/title.js`, `src/screen/person.js`, `src/screen/media.js`
- Test: `test/helpers.mjs`, `test/net.test.mjs`, `test/fixtures/net.json`

**Interfaces:**
- Produces (`src/net.js`):
  - `OPERATIONS: Record<string,string>`, `EXAMPLES: Record<string,object>` (reexportados de `src/data/*.js`).
  - `async gql(query: string, variables?: object): Promise<object>` → el objeto `data`. Lanza `kino.error("unavailable", …, {userMessage})` si la red falla, el HTTP no es 2xx con cuerpo JSON, o no hay `data` útil. Con `errors` y `data` parcial, devuelve `data` y registra los errores con `kino.log`.
  - `async op(name: string, variables?: object): Promise<object>` = `gql(OPERATIONS[name], variables)`; nombre desconocido → `kino.error("not_found", …)`.
  - `async suggest(q: string): Promise<Array<{id,title,year,kind,image,stars}>>` (endpoint `https://v3.sg.media-imdb.com/suggestion/a/<q>.json?showOriginalTitles=0`).
  - `async cached(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T>` sobre `kino.storage` (TTL nativo).
  - `headers(): object`, `sessionId(): string`, `dataLang(): "es"|"en"`.
- Produces (`src/i18n.js`): `t(es: string, en: string): string` (según `kino.lang`), `pair(es, en): {text, textEn}`.
- Produces (`src/plugin.js`): reexporta exactamente `home, browse, categories, widget, episodes` de `./catalog.js`; `meta` de `./meta.js`; `resolve` de `./video.js`; `screen, screenEvent` de `./screen/index.js`.
- Produces (`test/helpers.mjs`): `async setupKino({ fixture, record = process.env.KINO_RECORD === "1", device = "phone", config = {} }): Promise<object>` que instala `globalThis.kino = createKino(manifest, { replay | record: test/fixtures/<fixture>.json, device, config })` (de `sdk/kino-shim.mjs`) y devuelve ese `kino`. Las pruebas importan los módulos de `src/` después de llamarla.
- Stub contract (lo que deben exportar los stubs para que el build pase): `catalog.js` → las 5 funciones devolviendo `[]`/`{items:[]}`/`null`; `meta.js` → `meta()` devuelve `null`; `video.js` → `resolve()` lanza `kino.error("not_found")`; `screen/index.js` → `screen()` devuelve `{type:"emptyState", title:"IMDb"}` y `screenEvent()` devuelve `null`; `screen/ui.js` y `parse.js` vacíos (`export {}`); cada `screen/<feature>.js` → `export const tabs = []; export const routes = {}; export const events = {};`.

- [ ] **Step 1:** `package.json` con `"type":"module"`, devDependencies `esbuild ^0.21.0` y `jszip ^3.10.2`, scripts `build` (`esbuild src/plugin.js --bundle --format=esm --target=es2020 --outfile=plugin.js`), `pack` (`npm run build && node tools/pack.mjs`), `test` (`node --test test/*.test.mjs`), `sync` (`node tools/sync-data.mjs`). Correr `npm install`.
- [ ] **Step 2:** Copiar el kit del SDK y `tools/pack.mjs` (de `C:\dev\xuper\kino-plugin-xuper\tools\pack.mjs`, sin cambios de lógica). Escribir `tools/sync-data.mjs`: lee `C:\Users\User\Downloads\imdb_client\imdb_operations.json` e `imdb_examples.json` (ruta por argumento o esa por defecto) y escribe `src/data/operations.js` / `examples.js` como `export default {…}`. Correrlo.
- [ ] **Step 3:** `kino-plugin.json` completo según Global Constraints y spec §5.2: `version: "0.1.0"`, `description`, `author: "lordmacu"`, `theme {accent:"#F5C518", onAccent:"#000000", background:"#0F0F0F", surface:"#1A1A1A"}`, `screen {label:"IMDb", labelEn:"IMDb", icon:"movie", menuOpens:"screen", opensFrom:["menu","settings"]}`, `settings`: `postalCode` (text, «Código postal para Cines»), `country` (select US/CA/GB/ES/MX, por defecto US), `language` (select auto/es/en, por defecto auto). Escribir `src/plugin.js` y los stubs.
- [ ] **Step 4: Tests que fallan** en `test/net.test.mjs` (fixture `net`):
  - `op("TitleTriviaQuery", EXAMPLES.TitleTriviaQuery)` devuelve `data.title.id === "tt0133093"`.
  - `headers()` incluye `x-imdb-client-name === "imdb-app-android"` y `x-amzn-sessionid` que casa `/^\d{3}-\d{7}-\d{7}$/`; dos llamadas a `sessionId()` devuelven lo mismo.
  - `op("FanFavoritesQuery", {first:2})` trae `data.fanPicksTitles.edges.length === 2` (prueba la sesión anónima).
  - `suggest("the matrix")` incluye un ítem con `id === "tt0133093"`.
  - Con un `kino.fetch` sustituido que devuelve `{ok:false,status:503}`, `op(...)` rechaza con código `unavailable` y `userMessage` no vacío (Review Focus 2).
  - Con respuesta `{data:{title:{id:"tt1"}}, errors:[{message:"FORBIDDEN"}]}`, `gql` devuelve `{title:{id:"tt1"}}`.
  - `op("NoExiste")` rechaza con código `not_found`.
- [ ] **Step 5:** Correr `npm test` → FAIL (funciones vacías).
- [ ] **Step 6:** Implementar `src/net.js` e `src/i18n.js` (POST JSON con `kino.fetch(GRAPHQL, {method:"POST", headers:headers(), body:{json:{query, variables}}, timeoutMs:15000})`; ver `kino.d.ts` para la forma exacta de `body`). Grabar fixture con `KINO_RECORD=1 npm test`.
- [ ] **Step 7:** `npm test` (replay) → PASS; `npm run build` → crea `plugin.js`; `node sdk/validate.mjs .` → sin errores de manifest.
- [ ] **Step 8: Commit** `git add -A && git commit -m "Base del plugin: manifest, capa de red GraphQL y arnés de pruebas"`.

---

### Task 2: Mapeadores IMDb → Kino (`parse.js`)

**Files:**
- Modify (reemplaza stub): `src/parse.js`
- Test: `test/parse.test.mjs`, `test/fixtures/parse.json`

**Interfaces:**
- Consumes: `op`, `EXAMPLES` de Task 1 (solo en pruebas, para capturar nodos reales).
- Produces:
  - `titleItem(node: object): KinoItem | null` → `{id, ref:"title:<tt>", title, kind:"movie"|"series", year?, poster?, backdrop?, overview?, rating?, genres?, runtimeMinutes?, ids:{imdb}}`. Acepta los nodos `Title` que devuelven las consultas del catálogo (campos `ignoreUseGetUserPreferredTitleTxt`/`titleText`, `primaryImage`, `releaseYear`, `ratingsSummary`, `titleType`, `titleGenres`/`genres`, `runtime`, `plot`). `kind:"series"` si `titleType.canHaveEpisodes` o `titleType.id ∈ {tvSeries, tvMiniSeries}`. Sin `id` → `null`. Nunca deja claves con `undefined`/`null`.
  - `personItem(node): {id, name, image?, subtitle?}` (nodos `Name`).
  - `imageUrl(url: string, width: number): string` → inserta el redimensionado de IMDb (`…._V1_QL75_UX<width>_.jpg`) en URLs `m.media-amazon.com/images/M/…_V1_…`; cualquier otra URL se devuelve igual.
  - `fmtRuntime(seconds): string` ("2h 16m", "45m"), `fmtVotes(n): string` ("2.3M", "48K", "950"), `fmtMoney({amount, currency}): string` ("$14.4M"), `fmtDate(iso: string, lang): string`.
  - `edges(conn): object[]` → `conn?.edges?.map(e => e.node)` sin nulos.

- [ ] **Step 1: Tests que fallan** (`test/parse.test.mjs`, nodos capturados de `TopMeterTitlesQuery`, `ComingSoonQuery`, `NameMetaQuery`/`NamesMetadataQuery` y `TitleReduxOverviewQuery` con `EXAMPLES`):
  - `titleItem` de Matrix → `{id:"tt0133093", kind:"movie", year:1999, rating:8.7, ids:{imdb:"tt0133093"}}` y `poster` empieza con `https://`.
  - `titleItem` de una serie (`tt0944947`) → `kind:"series"`.
  - Un próximo estreno sin `ratingsSummary.aggregateRating` → sin clave `rating`, y `JSON.stringify(item)` no contiene `null` (Review Focus 1).
  - `titleItem({})` → `null`.
  - `imageUrl("https://m.media-amazon.com/images/M/MV5Babc._V1_.jpg", 300)` → `"https://m.media-amazon.com/images/M/MV5Babc._V1_QL75_UX300_.jpg"`.
  - `fmtRuntime(8160) === "2h 16m"`, `fmtVotes(2300174) === "2.3M"`, `fmtMoney({amount:14436128, currency:"USD"}) === "$14.4M"`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `src/parse.js` (funciones puras, sin red).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `"Mapeadores de IMDb a ítems de Kino"`.

---

### Task 3: Catálogo nativo — `home`, `browse`, `categories`, `widget`, `episodes`

**Files:**
- Modify (reemplaza stub): `src/catalog.js`
- Test: `test/catalog.test.mjs`, `test/fixtures/catalog.json`

**Interfaces:**
- Consumes: `op`, `cached` (Task 1), `titleItem`, `edges`, `imageUrl` (Task 2), `t`, `pair` (Task 1).
- Produces:
  - `ROWS: Record<string, {title:[es,en], fetch:(cursor?:string)=>Promise<{items:KinoItem[], next?:string}>}>` con ids: `popular`, `popularmovies`, `populartv`, `boxoffice`, `trailers`, `comingsoon`, `fanfavorites`, `top250movies`, `top250tv`, y dinámicos `genre:<Genre>`, `streaming:<providerId>`.
  - `async fetchRow(rowId: string, cursor?: string): Promise<{title:[es,en], items: KinoItem[], next?: string}>` (lo usa la pantalla).
  - `async home(): Row[]` → filas `popular`, `boxoffice`, `trailers`, `comingsoon` (en ese orden), cada una `{id, title, ref:"row:<id>", items}`, ítems con `open:{screen:{args:{route:"title", params:{id:"<tt>"}}}}`.
  - `async browse(ref: string, cursor?: string): Page` para `row:<id>`.
  - `async categories(): Category[]` → géneros de IMDb (Action, Adventure, Animation, Biography, Comedy, Crime, Documentary, Drama, Family, Fantasy, History, Horror, Music, Mystery, Romance, Sci-Fi, Sport, Thriller, War, Western) con título en español, `ref:"row:genre:<Genre>"`.
  - `async widget(): {title, items}` → 6 de `popular`.
  - `async episodes(ref: "title:<tt>"): {series, seasons, episodes}` → temporadas (`EpisodeRatingsSpotlightSeasonsQuery`) y episodios de la temporada actual (`EpisodeRatingsSpotlightEpisodesQuery`, o `gql` con `episodes`), refs `episode:<tt>`; película → `kino.error("not_found")`.
- Consultas: `TopMeterTitlesQuery` (enum `TopMeterTitlesType` de `docs/research/schema_types.json`), `TopGrossingReleasesQuery`, `TopTrendingVideoTrailersQuery`, `ComingSoonQuery` (fechas desde hoy), `FanFavoritesQuery` (devuelve solo ids → completar con `TitlesPersistedMetadataQuery`), `TitleChartRankingsQuery` (enum `TitleChartRankingsType`), `AdvancedTitleSearchQuery` (género, orden por popularidad, cursor), `StreamingPicksQuery`. Caché `cached(rowId+cursor, 30 min)`.

- [ ] **Step 1: Tests que fallan:** `home()` devuelve 4 filas con ids `["popular","boxoffice","trailers","comingsoon"]`, cada una con `ref` `row:…` y ≥1 ítem; todo ítem tiene `ids.imdb` y `open.screen.args.route === "title"`. `browse("row:top250movies")` → 50+ ítems y el primero tiene `rating ≥ 8.5`. `browse("row:genre:Horror", <next>)` devuelve ítems distintos a la primera página. `categories()` → 20 entradas, `ref` empieza con `row:genre:`. `widget().items.length === 6`. `episodes("title:tt0944947")` → `seasons.length ≥ 8` y episodios con `season` y `number`. `episodes("title:tt0133093")` rechaza con `not_found`. `browse("row:nada")` rechaza con `not_found`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `src/catalog.js`; grabar fixture (`KINO_RECORD=1`).
- [ ] **Step 4:** `npm test` → PASS; `npm run build`; `node sdk/run.mjs . home`, `node sdk/run.mjs . browse "row:top250tv"`, `node sdk/run.mjs . categories`, `node sdk/run.mjs . episodes "title:tt0944947"` sin avisos de validación.
- [ ] **Step 5: Commit** `"Catálogo nativo: filas, Ver más, categorías, widget y episodios"`.

---

### Task 4: `meta` para las fichas nativas de Kino

**Files:**
- Modify (reemplaza stub): `src/meta.js`
- Test: `test/meta.test.mjs`, `test/fixtures/meta.json`

**Interfaces:**
- Consumes: `gql`, `cached` (Task 1), `imageUrl` (Task 2).
- Produces: `async meta(query: {type, ids:{imdb?, tmdb?}, lang}): TitleMeta | null` → `{title, overview, poster, backdrop, year, genres, runtimeMinutes, ratings:[{source:"imdb", value}, {source:"metacritic", value}?], cast:[{name, character?, photo?}] (≤20)}`. **Una sola** petición `gql` compuesta (campos de `TitleReduxOverviewQuery`/`TitlePrincipalCreditsQuery` en `OPERATIONS`). Sin `ids.imdb` → `null` (no buscar por título). Caché 12 h por id.

- [ ] **Step 1: Tests que fallan:** `meta({type:"movie", ids:{imdb:"tt0133093"}})` → `ratings[0]` `{source:"imdb", value:8.7}`, `cast[0].name === "Keanu Reeves"`, `cast.length ≤ 20`, `runtimeMinutes === 136`; `meta({type:"movie", ids:{tmdb:603}})` → `null`; el kit registra exactamente 1 `kino.fetch` por llamada sin caché.
- [ ] **Step 2:** FAIL. **Step 3:** implementar y grabar fixture. **Step 4:** PASS + `node sdk/run.mjs . meta tt0133093` sin avisos.
- [ ] **Step 5: Commit** `"meta: nota y reparto de IMDb en las fichas de Kino"`.

---

### Task 5: Tráileres — `resolve`

**Files:**
- Modify (reemplaza stub): `src/video.js`
- Test: `test/video.test.mjs`, `test/fixtures/video.json`

**Interfaces:**
- Consumes: `op` (Task 1).
- Produces:
  - `async resolve(ref: string): Stream` → para `video:vi…`: `VideoPlaybackQuery` (variables como `EXAMPLES.VideoPlaybackQuery`, `includeCaptions:true`) → `{url, mime, durationMs?, expiresInSeconds?, subtitles?}`. Cualquier otro ref → `kino.error("not_found", …, {userMessage:"IMDb no tiene la película: solo información y tráileres."})`.
  - `pickStream(playbackUrls: Array<{url, mimeType, videoDefinition}>): {url, mime}` → MP4 de mayor definición ≤1080p; si no hay MP4, el HLS (`application/x-mpegURL`).
  - `expiresIn(url: string, nowMs?: number): number | undefined` → segundos hasta el `Expires=` de la URL menos 60.
  - `trailerRef(videoId: string): string` = `"video:" + videoId`.

- [ ] **Step 1: Tests que fallan:** `pickStream` con 270p/480p/720p/1080p MP4 + HLS → el de 1080p, `mime:"video/mp4"`; solo HLS → el HLS; `expiresIn("…?Expires=2000&…", 1_000_000)` → `940`; `resolve("video:vi2555431705")` → `url` empieza con `https://imdb-video.media-imdb.com/` y `expiresInSeconds > 0`; `resolve("title:tt0133093")` y `resolve("episode:tt1480055")` rechazan con `not_found` y ese `userMessage` (Review Focus 4).
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS + `node sdk/run.mjs . resolve video:vi2555431705`.
- [ ] **Step 5: Commit** `"Tráileres de IMDb reproducibles en Kino"`.

---

### Task 6: Núcleo de la pantalla — enrutador, estado y componentes

**Files:**
- Modify (reemplaza stubs): `src/screen/index.js`, `src/screen/ui.js`
- Test: `test/screen-core.test.mjs`

**Interfaces:**
- Consumes: `t`, `pair` (Task 1). Importa `tabs`, `routes`, `events` de los 8 módulos `src/screen/{home,rankings,search,news,cinemas,title,person,media}.js` (stubs de Task 1).
- Contrato de módulo de funcionalidad (lo cumplen Tasks 7–11):
  ```js
  export const tabs = [{ id, label:[es,en], order, load: async (ctx) => vm, view: (vm, ctx) => node }];
  export const routes = { "<name>": { load: async (params, ctx) => vm, view: (vm, ctx) => node,
                                      more?: async (vm, params, ctx) => vm } };
  export const events = { "<name>": async (ev, ctx) => answer };   // eventos propios, camelCase con prefijo del módulo (p. ej. rankingsPick)
  ```
  `vm` = modelo de vista compacto y serializable (solo lo que se dibuja; ≤12 KB). `ctx = {device, size, lang, state, route}`.
- Produces (`src/screen/index.js`):
  - `async screen(ctx)`: raíz `main` → pestañas (`state.tab`, por defecto la de menor `order`) con la vista de la pestaña; otra ruta → `routes[name].view(vm, ctx)`; sin vm → `ui.skeleton()`.
  - `async screenEvent(ev)`: eventos núcleo `open` (si `ev.route.args?.route` → navega a esa ruta; si no, carga la pestaña inicial), `tab` (arg id), `nav` (arg `{route, params}` → `load`, guarda vm, `route:{push}`), `more` (arg `{route, params}` o `{tab}` → `more()`), `retry`; delega el resto a `events`.
  - `vmKey(route: string, params: object): string` (JSON estable de params) y `pruneState(state, keepKeys): patch` que borra vms viejos hasta ≤48 KB (LRU por `state.order`).
- Produces (`src/screen/ui.js`, funciones puras que devuelven nodos válidos para `checkScreenTree`):
  - `navTap(route, params)` → `{event:"nav", arg:{route, params}}`.
  - `scaffold(ctx, {title?, body, tabs?, currentTab?, back?})`: teléfono → `Scaffold` + `AppBar` + `TabBar` de pestañas; TV → `Scaffold` `immersive` con `NavigationBar`/barra lateral y foco.
  - `titleRow(title:[es,en], items: KinoItem[], {more?})`: encabezado + fila horizontal de `titleCard` con `onTap: navTap("title", {id})`; ≤60 ítems.
  - `titleGridView(items, {onEndReached?, done?, loadingMore?})`: `GridView` de `titleCard` con `onTap` igual.
  - `personRow(title, people:[{id,name,image?,subtitle?}])`: fila de `CircleAvatar` + texto, `onTap: navTap("person", {id})`.
  - `hero(ctx, {image?, title, subtitle?, text?, chips?:string[], buttons?:node[]})`: teléfono `heroCard`; TV cabecera con `focusData`.
  - `button(label:[es,en], onPressed, {primary?})`, `watchButton(imdbId, kind)` (`go:{titleByIds:{imdb, kind}}`), `chipsBar(options:[{id,label}], value, event)`, `entryList(entries:[{title, subtitle?, onTap}])`, `textBlock(title?, text)`, `skeleton()`, `empty(msg:[es,en])`, `errorView(msg:[es,en])` (con botón `retry`).

- [ ] **Step 1: Tests que fallan** (`test/screen-core.test.mjs`, sin red; registra módulos falsos sustituyendo `routes`/`tabs` vía una función `register(mod)` exportada solo para pruebas):
  - `checkScreenTree(await screen(ctx))` sin errores para `device:"phone"` y `"tv"` (de `sdk/screen.mjs`, `apiVersion:39`).
  - `screenEvent({name:"nav", arg:{route:"x", params:{id:"1"}}, state:{}, route:{name:"main"}})` → respuesta con `route.push === "x"` y `state.vm[vmKey("x",{id:"1"})]`.
  - `open` con `route.args = {route:"x", params:{id:"2"}}` → empuja `x`.
  - 15 navegaciones seguidas con vms de 8 KB → `JSON.stringify(state).length ≤ 48*1024` aplicando cada parche (Review Focus 3); el vm de la ruta actual siempre está.
  - `titleRow` con 80 ítems → 60 `titleCard`, cada uno con `onTap.event === "nav"`.
  - Cada builder de `ui.js` pasa `checkScreenTree` en teléfono y TV.
- [ ] **Step 2:** FAIL. **Step 3:** implementar (nodos según `docs` `screen-components`, `screens`, `screen-immersive`; confirmar con `checkScreenTree`). **Step 4:** PASS; `node sdk/run.mjs . screen` y `node sdk/run.mjs . screen --device tv` sin avisos.
- [ ] **Step 5: Commit** `"Pantalla: enrutador, estado acotado y componentes comunes"`.

---

### Task 7: Pestañas Inicio, Rankings y Buscar

**Files:**
- Modify (reemplaza stubs): `src/screen/home.js`, `src/screen/rankings.js`, `src/screen/search.js`
- Test: `test/screen-tabs.test.mjs`, `test/fixtures/screen-tabs.json`

**Interfaces:**
- Consumes: `fetchRow`, `ROWS` (Task 3), `op`, `suggest`, `cached` (Task 1), `titleItem`, `personItem` (Task 2), builders de `ui.js` y el contrato de módulo (Task 6), `trailerRef` (Task 5).
- Produces:
  - `home.js`: pestaña `{id:"home", order:1}`: tráiler destacado (`TopTrendingVideoTrailersQuery`; hero con botón a ruta `trailer` de Task 11 y a `title`) + filas `popular`, `boxoffice`, `comingsoon`, `fanfavorites`, `trailers`, `streaming:amzn1.imdb.w2w.provider.prime_video.PRIME`, "Nacidos hoy" (`BornTodayQuery` con `today:"--MM-DD"` de hoy → `personRow`) y últimas noticias (3 de `NewsByCategoryQuery`, tocar → ruta `article` de Task 8). Ruta `grid` `{rowId}` (Ver más dentro de la pantalla, con `more` por cursor).
  - `rankings.js`: pestaña `{id:"rankings", order:2}` con chips `top250movies`, `top250tv`, `popularmovies`, `populartv`, `boxoffice`, `people` (`TopMeterNamesQuery`); evento `rankingsPick` cambia el chip.
  - `search.js`: pestaña `{id:"search", order:5}` con `TextField` de búsqueda; evento `searchSubmit` → `suggest()` + `MainSearchQuery` → títulos (`titleGridView`) y personas (`personRow`).
- [ ] **Step 1: Tests que fallan:** cada pestaña: `load` + `view` pasan `checkScreenTree` en teléfono y TV; vm ≤12 KB; Inicio tiene ≥6 secciones; Rankings con chip `top250tv` trae ítems `kind:"series"`; Buscar "keanu" trae `nm0000206` en personas y Matrix en títulos; un resultado de sugerencia que no es título ni persona se descarta.
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS.
- [ ] **Step 5: Commit** `"Pantalla: pestañas Inicio, Rankings y Buscar"`.

---

### Task 8: Pestañas Noticias y Cines

**Files:**
- Modify (reemplaza stubs): `src/screen/news.js`, `src/screen/cinemas.js`
- Test: `test/screen-news-cinemas.test.mjs`, `test/fixtures/screen-news-cinemas.json`

**Interfaces:**
- Consumes: `op`, `cached` (Task 1), `titleItem` (Task 2), `ui.js` + contrato (Task 6).
- Produces:
  - `news.js`: pestaña `{id:"news", order:3}`: chips de categoría (enum `NewsCategory` de `schema_types.json`), lista paginada (`NewsByCategoryQuery` con `after`), ruta `article` `{id}` (`NewsArticleQuery`: título, fuente, fecha, imagen, texto en bloques ≤2000 caracteres, botón `go:{url:{href, title}}` a la fuente).
  - `cinemas.js`: pestaña `{id:"cinemas", order:4}`: lee `kino.config` `postalCode`/`country`; sin código postal → vista con texto y botón que abre ajustes (`go`/`config` según docs) **sin llamar a IMDb** (Review Focus 5); con código → `NearbyTheatersQuery` (`location {postalCode:{postalCode, country}, radiusInMeters:20000}`); ruta `theater` `{id}` → `ShowtimesByTheaterQuery` (hoy → mañana) con películas y horarios; ruta `showtimes` `{titleId}` → `ShowtimesByTitleQuery` (la enlaza Task 9).
- [ ] **Step 1: Tests que fallan:** `checkScreenTree` teléfono/TV de cada vista; Noticias trae ≥5 artículos y `article` tiene texto no vacío y el botón de fuente; Cines con `config:{}` no hace ningún `kino.fetch`; con `config:{postalCode:"10001", country:"US"}` trae ≥1 sala y `theater` trae ≥1 película con horarios.
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS.
- [ ] **Step 5: Commit** `"Pantalla: Noticias y Cines"`.

---

### Task 9: Ficha de título

**Files:**
- Modify (reemplaza stub): `src/screen/title.js`
- Test: `test/screen-title.test.mjs`, `test/fixtures/screen-title.json`

**Interfaces:**
- Consumes: `op`, `gql`, `cached` (Task 1), `titleItem`, `personItem`, `fmt*`, `imageUrl` (Task 2), `episodes` (Task 3), `ui.js` + contrato (Task 6), `trailerRef` (Task 5). Enlaza por nombre a rutas `person` (Task 10), `gallery`, `videos`, `trailer` (Task 11), `showtimes` (Task 8), `article` (Task 8).
- Produces: ruta `title` `{id}`: cabecera (backdrop, título/original, año, duración, géneros, nota+votos, puesto Top 250, Metascore, resumen de premios), botones Ver tráiler (solo si hay video: ruta `trailer` `{videoId}`), Dónde verlo (`watchButton`), Videos, Galería, Horarios en cines; sinopsis, dirección, reparto (`personRow`, ≤15) y "Más como esta" (`titleRow`, `moreLikeThisTitles` vía `gql`); entradas a subrutas. Subrutas: `title.trivia`, `title.awards`, `title.reviews` (usuarios + crítica), `title.parents`, `title.specs` (taquilla + ficha técnica + idiomas + palabras clave), `title.episodes` `{id, season}` (con chips de temporada), `title.news`, `title.lists` (`RelatedUserListsQuery`; tocar una → ruta `list`). Ruta `list` `{id}`: `UserListQuery` → nombre, autor y `titleGridView` paginado (`more`). Carga de la ruta principal con ≤6 consultas en paralelo; cada subruta con 1–2.
- [ ] **Step 1: Tests que fallan:** `title` de `tt0133093`: `checkScreenTree` teléfono/TV, ≤600 nodos, vm ≤12 KB, contiene "8.7", "Keanu Reeves", un botón con `go.titleByIds.imdb === "tt0133093"` y un botón a `trailer`; un título sin videos (elegir uno de `ComingSoonQuery` con `videos.total === 0` en la fixture) no muestra el botón de tráiler (Review Focus 4); `title` de `tt0944947` tiene entrada a `title.episodes` y esa subruta con `season:"1"` lista 10 episodios con nota; `list` de `ls000024319` trae nombre y ≥3 títulos; cada subruta pasa `checkScreenTree` y trae datos no vacíos para Matrix.
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS.
- [ ] **Step 5: Commit** `"Pantalla: ficha de título con subsecciones"`.

---

### Task 10: Página de persona

**Files:**
- Modify (reemplaza stub): `src/screen/person.js`
- Test: `test/screen-person.test.mjs`, `test/fixtures/screen-person.json`

**Interfaces:**
- Consumes: `op`, `gql`, `cached` (Task 1), `titleItem`, `personItem`, `fmtDate`, `imageUrl` (Task 2), `ui.js` + contrato (Task 6). Enlaza a `title`, `gallery`, `videos`.
- Produces: ruta `person` `{id}`: foto, profesiones, nacimiento (fecha/lugar), muerte si hay, premios (`NameAwardsSummaryQuery`), "Conocido por" (`titleRow`), entradas a subrutas `person.bio`, `person.filmography` (por rol, `NameRecommendedFilmographyQuery` y créditos), `person.awards`, `person.trivia`, `person.news`; botones Galería y Videos (rutas de Task 11 con `{kind:"name", id}`).
- [ ] **Step 1: Tests que fallan:** `person` `nm0000206`: `checkScreenTree` teléfono/TV, contiene "1964", "Beirut", ≥4 títulos en "Conocido por" con `onTap` a `title`; `person.filmography` agrupa por rol y tiene ≥30 títulos; cada subruta pasa `checkScreenTree`.
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS.
- [ ] **Step 5: Commit** `"Pantalla: página de persona"`.

---

### Task 11: Galería, videos y reproductor de tráiler

**Files:**
- Modify (reemplaza stub): `src/screen/media.js`
- Test: `test/screen-media.test.mjs`, `test/fixtures/screen-media.json`

**Interfaces:**
- Consumes: `op`, `cached` (Task 1), `imageUrl` (Task 2), `trailerRef` (Task 5), `ui.js` + contrato (Task 6).
- Produces:
  - ruta `gallery` `{kind:"title"|"name", id, index?}`: `TitleImagesQuery` / `NameImagesJumpToQuery`(o equivalente del catálogo) → `PageView` de imágenes (≤24 por página, `more` para más) con pie de foto.
  - ruta `videos` `{kind, id}`: `TitleVideosQuery` / videos de persona → lista de miniaturas, tocar → ruta `trailer`.
  - ruta `trailer` `{videoId}`: nodo `video` `{key:"trailer", source:{ref: trailerRef(videoId)}, aspect:"16:9"}` (uno por pantalla) + título del video, duración y botón a la ficha del título dueño.
- [ ] **Step 1: Tests que fallan:** `gallery` de `tt0133093` → `PageView` con ≥10 imágenes y URLs redimensionadas; `videos` → ≥5 entradas con `onTap` a `trailer`; `trailer` tiene exactamente un nodo `video` con `source.ref === "video:vi…"`; todo pasa `checkScreenTree` teléfono/TV (con `apiVersion:39`).
- [ ] **Step 2–4:** FAIL → implementar (grabar fixture) → PASS.
- [ ] **Step 5: Commit** `"Pantalla: galería, videos y tráiler integrado"`.

---

### Task 12: Integración, empaquetado y prueba en dispositivo (líder)

**Files:**
- Create: `icon.png` (128×128 o 256×256 PNG ≤128 KB; `tools/make-icon.mjs` si se genera por código), `README.md`
- Modify: `kino-plugin.json` (`icon`, `version` final `1.0.0`)

- [ ] **Step 1:** `npm test` → todo PASS; `npm run build`; `node sdk/validate.mjs . --run home` (y `browse`, `meta`, `resolve`, `episodes`, `screen`) sin errores; `plugin.js` ≤1 MB.
- [ ] **Step 2:** `node sdk/run.mjs . screenEvent open` y navegación `nav` a `title`/`person`/`trailer` en teléfono y `--device tv` contra IMDb real.
- [ ] **Step 3:** `npm run pack` → `dist/imdb-1.0.0.kinoplugin`.
- [ ] **Step 4:** Instalar en Kino del teléfono (Redmi `985cd717`) y en una TV/emulador TV; recorrer la lista de spec §7 (Inicio de Kino, pantalla completa, ficha de película y serie, persona, galería, tráiler reproduciendo, Dónde verlo, Cines con código postal, ficha nativa con nota IMDb, widget). Capturas como evidencia.
- [ ] **Step 5:** README con instalación, ajustes y cómo regenerar datos (`npm run sync`) y fixtures (`KINO_RECORD=1 npm test`).
- [ ] **Step 6: Commit** `"Plugin IMDb 1.0.0: icono, empaquetado y README"`.
