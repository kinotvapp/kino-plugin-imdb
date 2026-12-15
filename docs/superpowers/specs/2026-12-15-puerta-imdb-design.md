# Puerta `imdb`: KIMDb como proveedor para otros plugins

Fecha: 2026-12-15 · Tamaño: cambio pequeño (manifiesto + un archivo nuevo + tests + README)

## Para qué

Que otros plugins de Kino usen los datos de IMDb que KIMDb ya sabe sacar (tráiler de un título, imágenes, metadata,
actores…) sin copiar sus consultas ni sus hosts. Kino hace de intermediario (`kino.plugins.call`); KIMDb solo abre una
puerta en su manifiesto (protocolo entre plugins, `contract.json` → `protocol`).

- **Meta:** un plugin cualquiera declara `consumes: { imdb: { repo: "kinotvapp/kino-plugin-imdb", door: "imdb", calls: [...] } }`
  y recibe datos limpios y estables.
- **No-metas:** rankings, cines, noticias, streams (flujos) en esta versión; se pueden sumar después sin romper.
- **Anti-meta:** una puerta que cambie de forma y rompa a quien la usa. Una vez publicada, solo se agregan llamadas o campos
  opcionales.

## Enfoques considerados

| | Enfoque | Por qué sí / no |
|---|---|---|
| **A (elegido)** | Una puerta `imdb` con llamadas concretas | Una línea de consentimiento, reusa las consultas y la caché existentes, crece sin romper |
| B | Varias puertas por tema (`titles`, `people`, `media`) | Consentimiento más fino, pero gasta 3 de 4 puertas y obliga a declarar varias; no aporta para datos públicos |
| C | Llamada genérica que pase cualquier GraphQL | Se rompe con cada cambio de IMDb, pasa fácil los 64 KB; descartado |

## La puerta

`kino-plugin.json` → `provides.imdb` (apiVersion 39, así que va arriba, sin `enhancements`).
`summary`: «Fichas, tráileres, imágenes y actores de IMDb» (≤ 120 caracteres).

| Llamada | `in` | `out` | Sale de |
|---|---|---|---|
| `search` | `{ q: string, year: number? }` | `Title[]` (máx. 20) | `suggest()` en `net.js` (solo `tt…`) |
| `title` | `{ id: string }` | `Title` | consulta de `meta.js` + `latestTrailer`, director |
| `cast` | `{ id: string }` | `Person[]` (máx. 20) | `principalCreditsV2` TOP_CAST (como `meta.js`, con `id nm…`) |
| `trailer` | `{ id: string }` | `Trailer` | `latestTrailer{id}` + `resolve()` de `video.js` |
| `images` | `{ id: string, after: string? }` | `{ images: Image[], next: string? }` | `pageImages` de `screen/media.js` (`tt…` o `nm…`) |
| `person` | `{ id: string }` | `PersonDetail` | `NameOverviewQuery` (+ `bio` corta) de `screen/person.js` |

Tipos (todos los campos menos `id` y el nombre son opcionales, para poder omitir lo que IMDb no traiga):

- `Title`: `id`, `title`, `kind` ("movie" | "series"), `year?`, `overview?`, `poster?`, `backdrop?`, `genres: string[]?`,
  `runtimeMinutes?`, `rating?`, `metascore?`, `directors: string[]?`, `trailerId?`.
- `Person`: `id`, `name`, `image?`, `character?`.
- `PersonDetail`: `id`, `name`, `image?`, `professions: string[]?`, `bio?` (≤ 1500 car.), `birthDate?`, `birthPlace?`,
  `deathDate?`, `knownFor: Title[]?`.
- `Trailer`: `videoId`, `ref` (`video:vi…`, estable), `origin` (`kinotvapp/kino-plugin-imdb`, para la tarjeta con `origin`
  que Kino reproduce dentro de KIMDb), `name?`, `url?`, `mime?`, `expiresInSeconds?` (la URL directa caduca), `thumbnail?`.
- `Image`: `url`, `caption?`.

## Reglas

- **Validación en la frontera:** `id` debe ser `^tt\d+$` (o `^nm\d+$` en `person`, `tt|nm` en `images`); si no,
  `throw kino.error("not_found", …)` (`kino.error` no tiene `bad_input`; el consumidor recibe `provider_failed`). Kino ya
  valida los tipos; esto valida el formato.
- **Sin datos:** como todo throw del proveedor llega como `provider_failed` (indistinguible de una caída), lo que IMDb no
  conoce responde `null`: `title`, `trailer` y `person` declaran `out` opcional (`"Title?"`, `"Trailer?"`,
  `"PersonDetail?"`); `cast` y `search` devuelven `[]`. Un fallo real de IMDb sí lanza.
- **Caché:** todo pasa por `cached()` de `net.js` (12 h para fichas, 30 min para imágenes/tráiler-id). La URL directa del
  tráiler no se guarda (caduca).
- **Peso:** cada respuesta muy por debajo de 64 KB (topes de 20 items, bio recortada) y dentro de 10 s (un tope de
  `timeoutMs` por consulta como `meta.js`).
- El idioma y el país los pone la configuración de KIMDb, como en el resto del plugin.

## Dónde va

- `src/door.js` (nuevo): las seis funciones `proto_imdb_<llamada>(arg)`, reutilizando `meta.js`, `video.js`, `parse.js`,
  `net.js` y lo exportable de `screen/media.js` / `screen/person.js` (extraer a una función exportada, sin duplicar).
- `src/plugin.js`: `export * from "./door.js"` (o las seis por nombre).
- `kino-plugin.json`: bloque `provides`; versión 1.0.8 (también `package.json`).
- `test/door.test.mjs`: una prueba por llamada con fixtures grabados (patrón de `test/helpers.mjs`) + ids inválidos.
- `README.md`: sección «Usar KIMDb desde tu plugin» con el `consumes` y un ejemplo de `kino.plugins.call`.
- Verificar con `node sdk/validate.mjs .` y `npm test`; reconstruir `plugin.js` con `npm run build`.

## Lo que queda al constructor

Nombres internos, la forma exacta de extraer las consultas compartidas, qué campos opcionales trae cada consulta y si
`search` filtra por `year` en el cliente.
