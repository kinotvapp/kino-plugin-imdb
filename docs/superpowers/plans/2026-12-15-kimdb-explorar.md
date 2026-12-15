# KIMDb Explorar y más de IMDb — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dónde verlo, reparto completo y 9 subpantallas más en la ficha, 4 en la persona, la pestaña Explorar (Subgéneros, Premios, Videos), tres llamadas nuevas en API KIMDb (`watch`, `fullCast`, `fromTmdb`) y el recorte automático de consultas en el build de KIMDb.

**Architecture:** La lógica de datos compartida (dónde verlo, reparto completo) vive en módulos de `src/` que usan tanto la puerta (`src/door.js`) como las pantallas. Cada grupo de pantallas nuevas va en su propio archivo de `src/screen/` registrado en `MODS` de `src/screen/index.js`, con el patrón `routes = { name: { load, view, more? } }` de `screen/title.js`. Los builds (`tools/build.mjs` nuevo y `tools/build-api.mjs`) comparten una función de recorte que saca la lista de `op("…")` del código.

**Tech Stack:** JS ESM (QuickJS en Kino), esbuild (API de JS), `node --test`, cintas grabadas (`test/helpers.mjs`, `KINO_RECORD=1`), `sdk/screen.mjs` `checkScreenTree`.

**Spec:** `docs/superpowers/specs/2026-12-15-kimdb-explorar-design.md`

## Global Constraints

- Rama `explorar` (sale de `puerta-imdb`). Commits como kinotvapp, **sin** `Co-Authored-By`. Sin push.
- Pantallas: vm ≤ 12 KB (`JSON.stringify(vm).length <= 12*1024`), ≤ 600 nodos, árbol limpio con `checkScreenTree(tree, "es", undefined, { apiVersion: 39 })` (sin `dropped`), sin `key` duplicadas; probado en phone, phone+immersive y tv+immersive+focusDetails, como `test/screen-title.test.mjs`.
- Toda lista con cursor se pagina con `more` (patrón `galleryRoute` de `screen/media.js` / `appendUnique` de `state.js`, tope `MAX_PAGED`).
- Textos en `["es", "en"]` como el resto. Imágenes con `imageUrl(url, ancho)` y `shortImg`/`fullImg` donde el vm guarda muchas.
- Cada request de pantalla con `timeoutMs` ≤ 9000; lo opcional (Dónde verlo en la ficha) con `.catch(() => null)` y nunca bloquea la carga principal.
- Puerta: cada request ≤ 4500 ms; respuestas ≤ 64 KB; tipos nuevos declarados en `api/kino-plugin.json` → `provides.imdb.types`; id inválido → `throw kino.error("not_found", …)`; desconocido → `null`/`[]`.
- `watch.country`: uno de `US CA GB ES MX`, por defecto `US`; entra en el encabezado `x-imdb-user-country` de esa petición y en la clave de caché.
- Ids de prueba: Matrix `tt0133093`, Breaking Bad `tt0903747`, Bryan Cranston `nm0186505`, Keanu Reeves `nm0000206`, interés `in0000015`, Óscar `ev0000003` (categoría `bestPicture`), Globos de Oro `ev0000292`, TMDB Matrix `603`.
- Versiones al final: KIMDb y API KIMDb `1.1.0`.

## Review Focus

- Título sin opciones de dónde verlo (`tt99999999` o uno viejo) → la sección no aparece y la ficha carga igual. Test en Task 2.
- Falla o demora de Dónde verlo → la ficha principal carga sin la sección (fetch que lanza para esa consulta). Test en Task 2.
- Reparto completo de una serie larga paginado con «Más» hasta `MAX_PAGED` sin pasar 12 KB. Test en Task 2.
- `fromTmdb` con un Kino sin `kino.meta` o que responde `null` → `null`, sin lanzar. Test en Task 1.
- Evento de premios cuyo id no da resultados → no aparece en la lista (los eventos de la lista se prueban uno por uno). Test en Task 4.

---

### Task 1: Datos compartidos + puerta (`watch`, `fullCast`, `fromTmdb`)

**Files:**
- Modify: `src/net.js` (`gql`/`op`/`headers` aceptan `opts.country`)
- Create: `src/watch.js`, `src/credits.js`
- Modify: `src/door.js`, `api/kino-plugin.json`, `tools/build-api.mjs` (entrada y `API_OPS`)
- Test: `test/watch-credits.test.mjs` (fixture `watch-credits`), `test/door.test.mjs`, `test/api-bundle.test.mjs`

**Interfaces:**
- Produces: `watchOptions(tt, { country, timeoutMs }) -> Promise<WatchOption[]>` en `src/watch.js`, con `WatchOption = { provider, category, url?, logo?, price? }` (`category` el texto que da IMDb, p. ej. «Suscripción»/«Subscription»); `fullCastPage(tt, after, { first = 50, timeoutMs }) -> Promise<{ people: CastMember[], next?: string } | null>` en `src/credits.js` con `CastMember = { id, name, image?, job, character?, episodes? }` (`job` = `category.text`, `episodes` = `episodeCredits.total`); `proto_imdb_watch`, `proto_imdb_fullCast`, `proto_imdb_fromTmdb` en `src/door.js`.
- `headers()`/`gql`/`op`/`cached`: si `opts.country` viene, gana sobre `kino.config.get("country")` en el encabezado y en la clave de caché.

- [ ] **Step 1: Tests que fallan**
  - `test/watch-credits.test.mjs`: `watchOptions("tt0133093", { country: "US" })` → no vacío, cada uno con `provider` y `category`; `watchOptions` con country `GB` hace una petición con `x-imdb-user-country: GB` (envolver `kino.fetch` y leer `init.headers`); `fullCastPage("tt0133093")` → 50 personas, primera `Keanu Reeves`, `job` no vacío, `next` string; la página siguiente con ese `next` trae otras personas; `fullCastPage("tt0903747")` → alguien con `episodes > 1`.
  - `test/door.test.mjs` (con `check()` existente): `watch {id:"tt0133093"}` valida; `watch {id:"tt0133093", country:"XX"}` → rejects `code === "not_found"`; `fullCast {id:"tt0133093"}` valida y `next` existe; `fromTmdb {tmdb:603, kind:"movie"}` con `kino.meta` simulado (envolver `globalThis.kino` con `meta: async (q) => ({ ids: { imdb: "tt0133093", tmdb: 603 } })`) → `{ id: "tt0133093" }`; una segunda llamada no vuelve a llamar a `kino.meta` (caché); `kino.meta` que devuelve `null` → `null`; sin `kino.meta` → `null`; `kind:"anime"` → rejects.
  - `test/api-bundle.test.mjs`: exporta exactamente los nueve `proto_imdb_*`; las tres nuevas funcionan desde `api/plugin.js` y validan; sigue < 80 000 bytes; la lista de consultas del bundle es exactamente `API_OPS`.
- [ ] **Step 2: Correr y ver que fallan** — `node --test test/watch-credits.test.mjs test/door.test.mjs` → FAIL (módulos/exports inexistentes).
- [ ] **Step 3: Implementar** — `watch.js` con `TitleWatchOptionsByCategoryQuery` (variables de su `EXAMPLES`, `tconst`), cacheado 6 h ya proyectado (`imdb.watch.<tt>` + país vía `cached`); `credits.js` con `FullCastAndCrewQuery` (`id`, `limit`, `after`), proyectado; `fromTmdb`: `typeof kino.meta === "function"` o `null`, `kino.meta({ type: kind, ids: { tmdb } })`, guarda solo el `tt` 30 días (`imdb.door.tmdb.<kind>.<tmdb>`). Manifiesto: tres llamadas y tipos `WatchOption`, `CastMember`. `build-api.mjs`: las nueve exports y `API_OPS` + `TitleWatchOptionsByCategoryQuery`, `FullCastAndCrewQuery`.
- [ ] **Step 4: Grabar, construir, correr** — `KINO_RECORD=1 node --test test/watch-credits.test.mjs test/door.test.mjs`, luego sin grabar; `npm run build:api`; `node sdk/validate.mjs api`; `npm test` → PASS.
- [ ] **Step 5: Commit** — `git commit -m "Dónde verlo, reparto completo y fromTmdb: datos compartidos y puerta de API KIMDb"`

### Task 2: Ficha de título — Dónde verlo y 10 subpantallas

**Files:**
- Create: `src/screen/titlemore.js`
- Modify: `src/screen/title.js` (sección Dónde verlo + entradas de `linkGrid`), `src/screen/index.js` (`MODS`)
- Test: `test/screen-titlemore.test.mjs` (fixture `screen-titlemore`)

**Interfaces:**
- Consumes: `watchOptions`, `fullCastPage` (Task 1).
- Produces: rutas `titleCast`, `titleReleases`, `titleAkas`, `titleLocations`, `titleTaglines`, `titleSynopsis`, `titleConnections`, `titleVersions`, `titleCrazyCredits`, `titleFaq`, `titlePersonEpisodes` (params `{ id }`; la última `{ id, nm }`).

- [ ] **Step 1: Tests que fallan** — con el helper `all(name, params)` de `screen-title.test.mjs` (copiarlo): cada ruta para `tt0133093` carga, vm ≤ 12 KB, árbol limpio en los 3 contextos, y su texto contiene un dato real (p. ej. `titleCast` contiene «Keanu Reeves» y un encabezado de oficio; `titleSynopsis` muestra el aviso de spoilers antes del texto; `titleConnections` tiene un título tocable `tt0234215`); `titleCast` de `tt0903747` con `more` dos veces crece sin pasar 12 KB y muestra un botón «Episodios» en una fila; `titlePersonEpisodes {id:"tt0903747", nm:"nm0186505"}` lista episodios; la ficha `title {id:"tt0133093"}` muestra «Dónde verlo» con al menos una opción cuyo `onTap` lleva `go.url`; con `kino.fetch` envuelto para que la consulta de dónde verlo lance, la ficha carga igual sin la sección; la grilla de enlaces de la ficha incluye las 10 entradas.
- [ ] **Step 2: Correr y ver que fallan** — `node --test test/screen-titlemore.test.mjs` → FAIL.
- [ ] **Step 3: Implementar** — una consulta por ruta (las del spec; las paginadas con `more`). Dónde verlo: en `loadTitle` en paralelo con lo opcional existente (`.catch(() => null)`), agrupado por `category`, cada opción un botón con `go: { url: { href, title } }`.
- [ ] **Step 4: Grabar y correr** — `KINO_RECORD=1 node --test test/screen-titlemore.test.mjs`, luego sin grabar; `node --test test/screen-title.test.mjs` (no se rompió la ficha); `npm test`.
- [ ] **Step 5: Commit** — `git commit -m "Ficha: Dónde verlo, reparto completo y nueve subpantallas más"`

### Task 3: Persona — Frases, Salarios, Familia, Otros trabajos

**Files:**
- Create: `src/screen/personmore.js`
- Modify: `src/screen/person.js` (entradas de su `linkGrid`), `src/screen/index.js` (`MODS`)
- Test: `test/screen-personmore.test.mjs` (fixture `screen-personmore`)

**Interfaces:**
- Produces: rutas `personQuotes`, `personSalaries`, `personFamily`, `personOtherWorks` (params `{ id }`).

- [ ] **Step 1: Tests que fallan** — para `nm0000206`: cada ruta carga y valida en los 3 contextos con un dato real (una frase; un salario con monto y título tocable; un familiar; un otro trabajo); las paginadas crecen con `more`; la página de la persona incluye las 4 entradas.
- [ ] **Step 2:** `node --test test/screen-personmore.test.mjs` → FAIL.
- [ ] **Step 3: Implementar** con `NameQuotesQuery`, `NameSalariesQuery`, `NameRelationsQuery` (los tipos de relación que el ejemplo acepte; probar padres/hijos/hermanos/parejas), `NameOtherWorksQuery`.
- [ ] **Step 4:** grabar, correr sin grabar, `node --test test/screen-person.test.mjs`, `npm test`.
- [ ] **Step 5:** `git commit -m "Persona: frases, salarios, familia y otros trabajos"`

### Task 4: Pestaña Explorar

**Files:**
- Create: `src/screen/explore.js`
- Modify: `src/screen/news.js`, `src/screen/cinemas.js`, `src/screen/search.js` (`order` 4, 5, 6), `src/screen/index.js` (`MODS`)
- Test: `test/screen-explore.test.mjs` (fixture `screen-explore`), y el test que verifique el orden de pestañas si existe (`screen-tabs.test.mjs`)

**Interfaces:**
- Produces: pestaña `{ id: "explore", label: ["Explorar", "Explore"], order: 3, icon }` (un ícono que ya acepte Kino, p. ej. `"explore"` si `checkScreenTree` lo admite; si no, el que use Rankings), evento `explorePick` (chips `interests` | `awards` | `videos`), rutas `interest {id}`, `awardEvent {eventId, winners}`, `videoList {kind}`.

- [ ] **Step 1: Tests que fallan** — la pestaña sale tercera; cada chip renderiza en los 3 contextos con vm ≤ 12 KB: Subgéneros con varias categorías y chips de intereses; Premios con la lista de eventos; Videos con las tres filas. `interest {id:"in0000015"}` → nombre, descripción y grilla paginada; `awardEvent {eventId:"ev0000003"}` → ganadores de Mejor película (contiene `tt15398776` Oppenheimer); cambiar a nominados da más resultados; **cada evento de la lista** devuelve ≥ 1 título (un test por evento: el que no, se quita de la lista); `videoList {kind:"trending"}` → videos cuyo `onTap` navega a `trailer {videoId}`; con `EventLiveResultsQuery` en `null` no hay banner (y con una respuesta simulada no nula sí).
- [ ] **Step 2:** `node --test test/screen-explore.test.mjs` → FAIL.
- [ ] **Step 3: Implementar** — consultas propias livianas para categorías de intereses, títulos por interés (o `InterestTitlesQuery` si su respuesta es liviana), premios (`advancedTitleSearch` con `awardConstraint`, probado en el spec) y los tres videos; `InterestQuery` y `EventLiveResultsQuery` con `op`.
- [ ] **Step 4:** grabar (`KINO_RECORD=1`), correr sin grabar, `npm test`.
- [ ] **Step 5:** `git commit -m "Pestaña Explorar: subgéneros, premios y videos"`

### Task 5: Recorte automático de consultas en los builds

**Files:**
- Create: `tools/trim-ops.mjs`, `tools/build.mjs`, `test/build-trim.test.mjs`
- Modify: `tools/build-api.mjs` (usa `tools/trim-ops.mjs`), `package.json` (`"build": "node tools/build.mjs"`)

**Interfaces:**
- Consumes: `API_OPS` de Task 1 (o derivarlo de lo que alcanza `door.js`).
- Produces: `usedOps(dir = "src") -> string[]` (nombres de los `op("X")` literales) y `trimPlugin(names) -> esbuild plugin` en `tools/trim-ops.mjs`, sin efectos al importarlo (que importar no ejecute un build).

- [ ] **Step 1: Tests que fallan** — `test/build-trim.test.mjs`: `usedOps()` devuelve los nombres que hay en `src/` (incluye `TitleWatchOptionsByCategoryQuery` y `FullCastAndCrewQuery`); en `src/` no hay ningún `op(` cuyo primer argumento no sea un texto literal (regex sobre los archivos); `plugin.js` contiene exactamente las consultas de `usedOps()` y ninguna otra (`\b[A-Z]\w+Query\b` de la tabla); `plugin.js` < 300 000 bytes.
- [ ] **Step 2:** `node --test test/build-trim.test.mjs` → FAIL.
- [ ] **Step 3: Implementar** — mover el plugin de recorte de `build-api.mjs` a `trim-ops.mjs`; `build.mjs` = el build de `npm run build` actual (mismas opciones) + recorte con `usedOps()`; falla si un nombre no está en la tabla.
- [ ] **Step 4:** `npm run build`, `npm run build:api`, `node sdk/validate.mjs .`, `node sdk/validate.mjs api`, `npm test` → PASS; anotar el tamaño de `plugin.js`.
- [ ] **Step 5:** `git commit -m "Build: solo las consultas que usa el código"`

### Task 6: READMEs, versiones y paquetes

**Files:** `README.md`, `api/README.md`, `kino-plugin.json`, `package.json`, `api/kino-plugin.json` (`1.1.0`), `plugin.js`, `api/plugin.js`

- [ ] **Step 1:** README de KIMDb: lo nuevo (Explorar, Dónde verlo, subpantallas) en la lista de funciones. `api/README.md`: `watch`, `fullCast`, `fromTmdb` en la tabla y el `consumes` con las nueve llamadas; `fromTmdb` explica que usa la caché de Kino.
- [ ] **Step 2:** versiones `1.1.0`; `npm run build`, `npm run build:api`, `npm run pack`, `node tools/pack.mjs api`.
- [ ] **Step 3:** `node sdk/validate.mjs .`, `node sdk/validate.mjs api`, `npm test` → PASS.
- [ ] **Step 4:** `git commit -m "KIMDb 1.1.0 y API KIMDb 1.1.0"`

## Olas (para ejecutar en paralelo)

- Ola 1: Task 1.
- Ola 2 (en paralelo, cada una en su worktree): Tasks 2, 3, 4, 5. Solo comparten `src/screen/index.js` (una línea de `MODS` cada una: el líder resuelve al fusionar).
- Ola 3: Task 6.

Fuera del plan (lo confirma el usuario): fusionar en `main`, subir KIMDb a GitHub y actualizar `kinotvapp/kino-plugin-imdb-api` con la carpeta `api/`.
