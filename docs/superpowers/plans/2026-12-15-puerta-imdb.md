# Puerta `imdb` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** KIMDb abre la puerta `imdb` (protocolo entre plugins de Kino) con seis llamadas: `search`, `title`, `cast`, `trailer`, `images`, `person`.

**Architecture:** El manifiesto declara `provides.imdb` (llamadas + tipos). Un archivo nuevo `src/door.js` exporta `proto_imdb_<llamada>(arg)` reutilizando `net.js` (`gql`, `op`, `cached`, `suggest`), `parse.js`, `video.js` (`resolve`, `trailerRef`) y `screen/media.js` (`pageImages`, que se exporta). `src/plugin.js` las re-exporta. Los tests validan cada respuesta contra los tipos del manifiesto con `sdk/protocol.mjs`.

**Tech Stack:** JS ESM (QuickJS en Kino), esbuild, `node --test`, fixtures grabados (`test/helpers.mjs`, `KINO_RECORD=1`).

**Spec:** `docs/superpowers/specs/2026-12-15-puerta-imdb-design.md`

## Global Constraints

- Commits como `kinotvapp` (ya configurado en el repo), **sin** línea `Co-Authored-By`.
- Respuesta ≤ 65 536 bytes y ≤ 10 s por llamada (`contract.json` → `protocol.call`). Cada request de red de la puerta lleva `timeoutMs` ≤ 4500 (el tráiler encadena dos).
- `summary` de la puerta: `Fichas, tráileres, imágenes y actores de IMDb` (≤ 120 car.).
- `origin` del tráiler: exactamente `kinotvapp/kino-plugin-imdb`; `ref`: `video:<videoId>` (usar `trailerRef`).
- Id inválido → `throw kino.error("not_found", …)`; desconocido → `null` (title/trailer/person) o `[]` (cast/search).
- Topes: `search` ≤ 20, `cast` ≤ 20, `knownFor` ≤ 8, `bio` ≤ 1500 caracteres, `images` página de 24 (la de `media.js`).
- Caché con `cached()`: 12 h (`HALF_DAY`) para ficha/reparto/persona, 30 min para id de tráiler e imágenes. La URL del tráiler no se cachea.
- Versión 1.0.8 en `kino-plugin.json` y `package.json`.

## Review Focus

- Serie (`tt0903747`, Breaking Bad) → `title.kind === "series"`. Test en Task 1.
- Id bien formado pero inexistente (`tt99999999`) → `title` y `trailer` dan `null`, `cast` da `[]`. Tests en Task 1 y 2.
- Título sin tráiler (`tt0000001`) → `trailer` da `null`, no lanza. Test en Task 2.
- `search` con `q` en blanco (`"  "`) → `[]` sin tocar la red (Kino deja pasar `""` porque es `string`). Test en Task 1.
- Paginación de `images`: el `next` devuelto, pasado como `after`, trae otra página distinta. Test en Task 2.

---

### Task 1: Manifiesto + `search`, `title`, `cast`

**Files:**
- Modify: `kino-plugin.json` (bloque `provides` completo, las seis llamadas)
- Modify: `src/net.js:67` (`suggest(q, opts)`)
- Create: `src/door.js`
- Modify: `src/plugin.js`
- Test: `test/door.test.mjs`, fixture `test/fixtures/door.json` (grabar con `KINO_RECORD=1`)

**Interfaces:**
- Produces: manifiesto `provides.imdb` (abajo); en `src/door.js`: `proto_imdb_search({ q, year? }) -> Title[]`, `proto_imdb_title({ id }) -> Title|null`, `proto_imdb_cast({ id }) -> Person[]`; helper interno `assertId(id, re)` que lanza `kino.error("not_found", …)`; test helper `check(call, arg, out)` en el test.
- `suggest(q, opts = {})`: `opts.timeoutMs` se pasa a `getJson`.

Bloque a pegar en `kino-plugin.json` (después de `consumes`):

```json
"provides": { "imdb": {
  "summary": "Fichas, tráileres, imágenes y actores de IMDb",
  "calls": {
    "search":  { "in": { "q": "string", "year": "number?" }, "out": "Title[]" },
    "title":   { "in": { "id": "string" }, "out": "Title?" },
    "cast":    { "in": { "id": "string" }, "out": "Person[]" },
    "trailer": { "in": { "id": "string" }, "out": "Trailer?" },
    "images":  { "in": { "id": "string", "after": "string?" }, "out": { "images": "Image[]", "next": "string?" } },
    "person":  { "in": { "id": "string" }, "out": "PersonDetail?" }
  },
  "types": {
    "Title": { "id": "string", "title": "string", "kind": "string", "year": "number?", "overview": "string?", "poster": "string?", "backdrop": "string?", "genres": "string[]?", "runtimeMinutes": "number?", "rating": "number?", "metascore": "number?", "directors": "string[]?", "trailerId": "string?" },
    "Person": { "id": "string", "name": "string", "image": "string?", "character": "string?" },
    "PersonDetail": { "id": "string", "name": "string", "image": "string?", "professions": "string[]?", "bio": "string?", "birthDate": "string?", "birthPlace": "string?", "deathDate": "string?", "knownFor": "Title[]?" },
    "Trailer": { "videoId": "string", "ref": "string", "origin": "string", "name": "string?", "url": "string?", "mime": "string?", "expiresInSeconds": "number?", "thumbnail": "string?" },
    "Image": { "url": "string", "caption": "string?" }
  }
} }
```

- [ ] **Step 1: Escribir los tests que fallan** en `test/door.test.mjs`

Arriba: `setupKino({ fixture: "door" })`, luego `import("../src/door.js")`, `parseProvides` y `validateOutput`/`validateInput` de `../sdk/protocol.mjs` sobre `manifest.provides`. Helper:

```js
const door = parseProvides(manifest.provides)[0];
async function check(call, arg) {
  assert.ok(validateInput(door.calls[call].input, door.types, arg).ok, "input");
  const out = await d["proto_imdb_" + call](arg);
  const v = validateOutput(door.calls[call].output, door.types, out);
  assert.ok(v.ok, v.message);            // tipos y ≤ 64 KB
  return out;
}
```

Tests:
- `"title de Matrix"`: `check("title", { id: "tt0133093" })` → `title` truthy, `kind === "movie"`, `year === 1999`, `rating > 0`, `poster.startsWith("https://")`, `directors.length > 0`, `trailerId` empieza por `vi`.
- `"title de una serie"`: `tt0903747` → `kind === "series"`.
- `"title desconocido es null"`: `tt99999999` → `null`; y `cast` del mismo → `[]`.
- `"id inválido lanza"`: `await assert.rejects(d.proto_imdb_title({ id: "603" }))` y lo mismo con `{ id: "nm0000206" }`.
- `"cast de Matrix"`: `[0].name === "Keanu Reeves"`, `[0].id` empieza por `nm`, longitud 1..20, algún `character`.
- `"search matrix 1999"`: `check("search", { q: "matrix", year: 1999 })` → no vacío, todos `year === 1999`, todos los `id` `^tt\d+$`, ≤ 20; y el primero es `tt0133093`.
- `"search en blanco"`: con `kino.fetch` envuelto contando llamadas (patrón de `test/meta.test.mjs`), `check("search", { q: "  " })` → `[]` y 0 fetches.
- `"timeouts ≤ 4500"`: envolviendo `kino.fetch`, `title` y `search` pasan `init.timeoutMs <= 4500`.

- [ ] **Step 2: Correr y ver que fallan**

Run: `node --test test/door.test.mjs`
Expected: FAIL (`Cannot find module '../src/door.js'`).

- [ ] **Step 3: Implementar**

- `kino-plugin.json`: pegar el bloque.
- `src/net.js`: `suggest(q, opts = {})` pasa `opts.timeoutMs` a `getJson`.
- `src/door.js`: una sola consulta `TITLE` (cacheada `imdb.door.title.<id>`, `HALF_DAY`, `timeoutMs: 4500`) con: `id titleText originalTitleText releaseYear{year} titleType{id canHaveEpisodes} primaryImage{url} plot runtime genres ratingsSummary{aggregateRating} metacritic{metascore{score}} latestTrailer{id}`, directores (`principalCreditsV2` del primer grupo que no es reparto, como `loadTitle` en `screen/title.js`) y reparto TOP_CAST con `name{id nameText primaryImage}` y personaje (como `meta.js`). `proto_imdb_title` y `proto_imdb_cast` leen esa misma respuesta cacheada. `kind` con la regla de `titleItem` (`parse.js`); `poster` `imageUrl(…, 600)`, `backdrop` `imageUrl(…, 1280)`; quitar campos vacíos.
- `proto_imdb_search`: `q.trim()` vacío → `[]`; `suggest(q, { timeoutMs: 4500 })`, solo ids `tt`, filtro por `year` si viene, `kind` `series` si `qid` es `tvSeries`/`tvMiniSeries`, `poster` `imageUrl(image, 300)`, máx. 20.
- `src/plugin.js`: `export * from "./door.js";`

- [ ] **Step 4: Grabar el fixture y correr**

Run: `KINO_RECORD=1 node --test test/door.test.mjs` y luego `node --test test/door.test.mjs`
Expected: PASS ambos (el segundo sin red).

- [ ] **Step 5: Commit**

```bash
git add kino-plugin.json src/net.js src/door.js src/plugin.js test/door.test.mjs test/fixtures/door.json
git commit -m "Puerta imdb: search, title y cast para otros plugins"
```

### Task 2: `trailer`, `images`, `person`

**Files:**
- Modify: `src/screen/media.js` (exportar `pageImages(p, after, opts)`)
- Modify: `src/door.js`
- Test: `test/door.test.mjs` (+ regrabar `test/fixtures/door.json`)

**Interfaces:**
- Consumes: `check()`, `assertId()`, la consulta cacheada `TITLE` de Task 1 (su `latestTrailer.id`).
- Produces: `proto_imdb_trailer({ id }) -> Trailer|null`, `proto_imdb_images({ id, after? }) -> { images: Image[], next? }`, `proto_imdb_person({ id }) -> PersonDetail|null`.
- `pageImages(p, after, opts = {})`: `p = { kind: "name"|"title", id }`; `opts.timeoutMs` llega a `op`. Devuelve `{ images: [{ u, c }], after }` (sin cambios de forma para la pantalla).

- [ ] **Step 1: Tests que fallan**
- `"trailer de Matrix"`: `check("trailer", { id: "tt0133093" })` → `ref === "video:" + videoId`, `origin === "kinotvapp/kino-plugin-imdb"`, `url` empieza por `https://`, `mime` es `video/mp4` o HLS.
- `"sin tráiler es null"`: `tt0000001` → `null`; `tt99999999` → `null`.
- `"images de título y persona"`: `{ id: "tt0133093" }` → `images.length > 0`, cada `url` `https://`; `{ id: "nm0000206" }` → `images.length > 0`.
- `"images pagina"`: con el `next` de la primera, `{ id: "tt0133093", after: next }` → primer `url` distinto al de la página 1.
- `"person Keanu"`: `{ id: "nm0000206" }` → `name === "Keanu Reeves"`, `birthDate` empieza por `1964`, `knownFor` 1..8 con ids `tt`, `bio.length <= 1500`.
- `"person inválido lanza"`: `{ id: "tt0133093" }` → rejects; `nm99999999` → `null`.

- [ ] **Step 2: Correr y ver que fallan**

Run: `node --test test/door.test.mjs` → FAIL (`proto_imdb_trailer is not a function`).

- [ ] **Step 3: Implementar**
- `trailer`: `videoId` de la consulta `TITLE` cacheada; sin él → `null`. Pedir `video(id){name{value} thumbnail{url}}` solo si hace falta, o tomarlo de `resolve(trailerRef(videoId))` (`video.js`; pasarle `timeoutMs` 4500 si hace falta, agregando un `opts` opcional a `resolve` sin cambiar su uso actual). `resolve` lanza `not_found` si no hay stream → devolver el `Trailer` sin `url` en ese caso.
- `images`: `assertId(id, /^(tt|nm)\d+$/)`; `pageImages({ kind: id.startsWith("nm") ? "name" : "title", id }, after, { timeoutMs: 4500 })`; mapear `{ u, c }` → `{ url, caption }`, `after` → `next`.
- `person`: `assertId(id, /^nm\d+$/)`; consulta propia cacheada `imdb.door.person.<id>` con `nameText primaryImage professions birthDate birthLocation deathDate bio{text{plainText}} knownFor(first:8)` (copiar los campos de `NameOverviewQuery` en `src/data/operations.js` que use `load` de `screen/person.js`); `knownFor` con `titleItem`; `bio` recortada a 1500; desconocido → `null`.

- [ ] **Step 4: Regrabar y correr**

Run: `KINO_RECORD=1 node --test test/door.test.mjs` y `node --test test/door.test.mjs`, más `node --test test/screen-media.test.mjs` (la galería no cambió).
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/screen/media.js src/door.js src/video.js test/door.test.mjs test/fixtures/door.json
git commit -m "Puerta imdb: trailer, images y person"
```

### Task 3: Plugin «API KIMDb» (`api/`) construido solo con la puerta

(Reemplaza la Task 3 original: ver «Cambio» al final del spec.)

**Files:**
- Create: `api/kino-plugin.json`, `tools/build-api.mjs`, `test/api-bundle.test.mjs`
- Create (generado por el build, se commitea): `api/plugin.js`, `api/icon.png` (copia de `icon.png`)
- Modify: `kino-plugin.json` (quitar `provides`), `src/plugin.js` (quitar los `proto_imdb_*`), `package.json` (script `build:api`), `test/door.test.mjs` (leer `provides` de `api/kino-plugin.json`)

**Interfaces:**
- Consumes: los seis `proto_imdb_*` de `src/door.js` (Tasks 1-2), sin cambiarlos.
- Produces: `npm run build:api` → `api/plugin.js`; `const API_OPS = ["NameOverviewQuery", "TitleImagesQuery", "NameImagesQuery", "VideoPlaybackQuery"]` en `tools/build-api.mjs`.

`api/kino-plugin.json`: `id` `imdbapi`, `name` `API KIMDb`, `description` `Datos de IMDb para otros plugins de Kino: fichas, reparto, tráileres, imágenes y personas. Sin interfaz.`, `version` `1.0.0`, `apiVersion` 20, `entry` `plugin.js`, `icon` `icon.png`, `author` `kinotvapp`, `homepage` `https://github.com/kinotvapp/kino-plugin-imdb-api`, `color` `#F5C518`, `hosts` `["caching.graphql.imdb.com", "v3.sg.media-imdb.com"]`, sin `capabilities` ni `settings`, y el bloque `provides` movido tal cual desde `kino-plugin.json`.

- [ ] **Step 1: Tests que fallan**
- `test/door.test.mjs`: el `manifest` de `check()` sale de `api/kino-plugin.json` (los tests de la puerta siguen pasando contra `src/door.js`).
- `test/api-bundle.test.mjs` con `setupKino({ fixture: "door" })` (misma cinta; no grabar nada nuevo) e `import("../api/plugin.js")`:
  - `"exporta solo la puerta"`: las claves exportadas son exactamente los seis `proto_imdb_*`.
  - `"las seis llamadas funcionan desde el bundle"`: `title`/`cast`/`trailer`/`images` de `tt0133093`, `person` de `nm0000206`, `search` `{ q: "matrix", year: 1999 }`; cada respuesta pasa `validateOutput` contra `api/kino-plugin.json` y no es `null`/vacía. Usar exactamente los argumentos que `test/door.test.mjs` ya grabó en la cinta (si alguno no está, reusar el de door.test).
  - `"es liviano"`: `api/plugin.js` < 80 000 bytes y no contiene `"TitleVideosQuery"` (prueba de que la tabla está recortada).
- Root manifest: `kino-plugin.json` sin `provides` (aserción en `test/api-bundle.test.mjs`).

- [ ] **Step 2: Correr y ver que fallan**

Run: `node --test test/api-bundle.test.mjs` → FAIL (no existe `api/plugin.js`).

- [ ] **Step 3: Implementar**
- `tools/build-api.mjs`: esbuild (API de JS, el mismo `format: "esm"`, `target: "es2020"`, `bundle: true` que `npm run build`) con entrada virtual `export { …los seis… } from "<abs>/src/door.js"` y un plugin `onLoad` que, para `src/data/operations.js` y `src/data/examples.js`, devuelve un módulo con solo las claves de `API_OPS` (importando las tablas reales en Node y escribiendo `export const OPERATIONS = {…}` / el nombre de export que use cada archivo). Falla el build si una clave de `API_OPS` no existe. Escribe `api/plugin.js` y copia `icon.png` a `api/icon.png`. Imprime el tamaño.
- `package.json`: `"build:api": "node tools/build-api.mjs"`.
- Quitar `provides` del `kino-plugin.json` raíz y los `proto_imdb_*` de `src/plugin.js`.

- [ ] **Step 4: Construir, validar y correr**

Run: `npm run build:api` → imprime el tamaño (< 80 KB).
Run: `node sdk/validate.mjs api` → sin problemas (la nota lista `proto_imdb_*` × 6). Si avisa de `hosts` sin capacidades u otra regla, reportar NEEDS_CONTEXT con el mensaje exacto.
Run: `node sdk/validate.mjs .` → sin problemas.
Run: `npm test` → todo PASS.

- [ ] **Step 5: Commit**

```bash
git add api tools/build-api.mjs package.json kino-plugin.json src/plugin.js test/door.test.mjs test/api-bundle.test.mjs
git commit -m "API KIMDb: plugin aparte con solo la puerta imdb y sus cuatro consultas"
```

### Task 4: READMEs, versiones, builds y paquetes

**Files:**
- Create: `api/README.md`
- Modify: `README.md`, `kino-plugin.json` y `package.json` (`1.0.8`), `plugin.js` (build), `tools/pack.mjs` (carpeta opcional)

- [ ] **Step 1: `api/README.md`** (es el README del repo publicado): qué es (sin interfaz, solo datos), la tabla de las seis llamadas (in → out, la del spec), el `consumes` listo para copiar:

```json
"consumes": { "imdb": { "repo": "kinotvapp/kino-plugin-imdb-api", "door": "imdb", "calls": ["search", "title", "cast", "trailer", "images", "person"] } }
```

un ejemplo `const t = await kino.plugins.call("imdb", "trailer", { id: "tt0133093" });`, que `null` es «IMDb no lo tiene», que la `url` del tráiler caduca (`expiresInSeconds`) y que una tarjeta con `origin` + `ref` lo reproduce en KIMDb; `recommends` + `go.installPlugin` para invitar a instalar API KIMDb; y una línea: «El código vive en kinotvapp/kino-plugin-imdb; esta carpeta se genera con `npm run build:api`».
- [ ] **Step 2: `README.md`** de KIMDb: una sección corta «Datos para otros plugins» que apunta a API KIMDb y a `api/README.md`, y cómo regenerarlo (`npm run build:api`).
- [ ] **Step 3: `tools/pack.mjs`** acepta una carpeta opcional (`node tools/pack.mjs api` empaqueta `api/` en `dist/imdbapi-1.0.0.kinoplugin`); sin argumento hace lo de hoy.
- [ ] **Step 4: Versiones y builds**

Run: subir `kino-plugin.json` y `package.json` a `1.0.8`; `npm run build`, `npm run build:api`, `npm run pack`, `node tools/pack.mjs api`.
Expected: `dist/imdb-1.0.8.kinoplugin` y `dist/imdbapi-1.0.0.kinoplugin`.
Run: `node sdk/validate.mjs .`, `node sdk/validate.mjs api`, `npm test` → limpios / PASS.

- [ ] **Step 5: Commit**

```bash
git add api/README.md README.md kino-plugin.json package.json plugin.js api/plugin.js tools/pack.mjs dist/imdb-1.0.8.kinoplugin dist/imdbapi-1.0.0.kinoplugin
git commit -m "KIMDb 1.0.8 y API KIMDb 1.0.0: READMEs, builds y paquetes"
```

### Fuera del plan (lo confirma el usuario)
Crear `kinotvapp/kino-plugin-imdb-api` en GitHub, publicar el contenido de `api/` (commits como kinotvapp), topic `kino-plugin`, y empujar `puerta-imdb`/`main` de KIMDb.
