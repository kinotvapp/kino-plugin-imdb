# KIMDb: más de IMDb (Explorar, Dónde verlo, fichas y personas más completas) — diseño

Fecha: 2026-12-15 · Tamaño: proyecto · Rama: sobre `puerta-imdb`

## Para qué

KIMDb trae una tabla de 212 consultas de la app de IMDb y llama a 29. El dueño quiere aprovechar mucho más de lo que IMDb
ofrece sin cuenta: dónde ver un título, el reparto completo, los datos que faltan en la ficha y en la persona, explorar por
subgéneros, los premios y los videos. Además, que otros plugins reciban «dónde verlo» y el reparto completo por la puerta
de API KIMDb, y que el plugin solo cargue las consultas que de verdad usa (hoy arrastra ~240 KB muertos).

- **Éxito:** cada cosa de la lista se ve y funciona en teléfono y en TV, con los mismos patrones de pantalla que ya tiene
  KIMDb; `plugin.js` más liviano que hoy (430 KB) aunque haga más.
- **No-metas:** nada con cuenta (lista de seguimiento, calificar, perfiles), anuncios, foros, Alexa, subir imágenes.
- **Anti-metas:** que el plugin se marque «No responde» (cada carga termina bien dentro de su plazo); que una pantalla pase
  los límites de Kino y no se dibuje; que la ficha principal se vuelva lenta por las secciones nuevas.

## Enfoques considerados

| | Enfoque | Por qué sí / no |
|---|---|---|
| **A (elegido)** | Una pestaña nueva **Explorar** con chips Subgéneros / Premios / Videos; lo de títulos y personas como subpantallas de sus fichas | 6 pestañas, un patrón conocido (los chips de Rankings), nada escondido |
| B | Repartir en pestañas existentes (filas en Inicio, chip en Rankings) | Inicio se alarga y Premios queda escondido |
| C | Tres pestañas nuevas | 8 pestañas: demasiado para la barra del teléfono |

Para cada pantalla nueva: **consulta de la app (`op`) si su respuesta es liviana; si no, una consulta propia (`gql`) que
pida solo lo que se muestra**, como ya hace `screen/title.js`. Lo que cuenta es la función, no la cantidad de `op`.
Medido en vivo (Matrix, US): ver la tabla de cada sección.

## Lo que se agrega

### 1. Ficha de título (`screen/title.js`)

**Dónde verlo**, sección visible en la ficha principal, debajo de «Disponible en tus plugins»:
`TitleWatchOptionsByCategoryQuery` (2,8 KB, 0,7 s; variables de su `EXAMPLES`, `platformId`/`platformLinkFormatId`
`ANDROID`). Agrupado por categoría (Suscripción, Alquiler, Compra, Gratis…), cada opción con nombre y logo del servicio;
tocarla abre su enlace con `go.url` (solo desde el toque de la persona). Depende del país del ajuste `country` (ya existe).
Se carga **aparte de la ficha** (después, o en paralelo con `.catch`), para que una falla o demora no frene la ficha; sin
opciones, la sección no aparece.

Entradas nuevas en la grilla de enlaces de la ficha (cada una una ruta `title<Algo>` con `load`/`view`, paginada con
«Más» cuando la consulta tiene cursor):

| Ruta | Consulta | Medido |
|---|---|---|
| `titleCast` Reparto y equipo completos | `FullCastAndCrewQuery` (agrupado por oficio: reparto, dirección, guion…) | 7,5 KB / 5 ítems |
| `titleReleases` Estrenos por país | `TitleReleaseDatesQuery` | 1,6 KB |
| `titleAkas` Títulos en otros países | `TitleAkasQuery` | 1,6 KB |
| `titleLocations` Locaciones | `TitleFilmingLocationsQuery` | 3,0 KB |
| `titleTaglines` Lemas | `TitleTaglinesQuery` | 1,5 KB |
| `titleSynopsis` Sinopsis completa | `TitlePlotSynopsisQuery` (aviso de spoilers antes de mostrarla) | 16,6 KB |
| `titleConnections` Conexiones (secuelas, referencias…) | `TitleConnectionsQuery` (títulos tocables) | 1,4 KB |
| `titleVersions` Versiones alternativas | `TitleAlternateVersionsQuery` | 1,9 KB |
| `titleCrazyCredits` Créditos curiosos | `TitleCrazyCreditsQuery` | 2,5 KB |
| `titleFaq` Preguntas frecuentes | `TitleFaqQuery` (respuestas con spoiler, marcadas) | 7,1 KB |

En una **serie**, cada persona del reparto completo muestra cuántos episodios hizo; tocarla abre la persona (como hoy) y
además hay una ruta `titlePersonEpisodes {tt, nm}` («Episodios de <persona>») con
`EpisodesByNameOverviewViaTitleQuery` / `EpisodesByNameForSeasonViaTitleQuery`, a la que se llega con un botón
«Episodios» en la fila.

### 2. Persona (`screen/person.js`)

Entradas nuevas en su grilla de enlaces:

| Ruta | Consulta | Medido |
|---|---|---|
| `personQuotes` Frases | `NameQuotesQuery` | 1,1 KB |
| `personSalaries` Salarios | `NameSalariesQuery` (título + monto) | 1,2 KB |
| `personFamily` Familia | `NameRelationsQuery` (padres, hijos, hermanos, parejas; personas tocables cuando tienen `nm`) | 0,6 KB |
| `personOtherWorks` Otros trabajos | `NameOtherWorksQuery` | 0,8 KB |

La entrada solo aparece si la persona tiene datos de eso cuando ya vienen en la carga de la persona; si no, se muestra y la
subpantalla dice «Sin datos» (decisión del constructor según el costo).

### 3. Pestaña nueva «Explorar» (`screen/explore.js`)

Orden de las pestañas (decisión del líder: renumerar, no decimales): Inicio 1, Rankings 2, **Explorar 3**, Noticias 4,
Cines 5, Buscar 6.

Chips arriba, como Rankings: **Subgéneros · Premios · Videos**. El chip elegido se guarda en el vm de la pestaña.

**Subgéneros.** Las categorías de intereses de IMDb (27: Franquicia, Animación, Terror…) cada una con sus intereses
(«terror psicológico», «anime shōnen»). `InterestCategoriesQuery` pesa 377 KB (2,2 s) y `PopularInterestsQuery` 178 KB:
usar **consultas propias** que pidan solo `id`, nombre e imagen chica. Vista: una sección por categoría con chips o
tarjetas de intereses. Tocar uno abre la ruta `interest {id}`: `InterestQuery` (nombre, descripción, imagen; 3 KB) y sus
títulos con `InterestTitlesQuery` (búsqueda avanzada filtrada por ese interés), en grilla, paginada.

**Premios.** IMDb no expone `event` en esta API; lo que sí funciona (probado):
`advancedTitleSearch(constraints:{awardConstraint:{allEventNominations:[{eventId, winnerFilter, searchAwardCategoryId?}]}},
sort RELEASE_DATE DESC)`, en una consulta propia. Vista: lista fija de eventos (Óscar `ev0000003`, Globos de Oro
`ev0000292`, y los demás que el constructor verifique con un test: BAFTA, Emmy, Cannes, SAG, Critics' Choice, Goya, Ariel);
tocar uno abre la ruta `awardEvent {eventId}` con chips **Ganadores · Nominados** y, para el Óscar, la categoría «Mejor
película» por defecto (`searchAwardCategoryId: "bestPicture"`, probado). Grilla de títulos con año, paginada.
Arriba de la lista, si `EventLiveResultsQuery` no es `null` (hay una gala en curso), un banner con el evento y sus ganadores
en vivo; hoy responde `null` y el banner no aparece.

**Videos.** Tres secciones, cada una una fila horizontal con «Ver todo» (ruta `videoList {kind}`):
Tráileres en tendencia (`TrendingTrailersQuery`, 30 KB / 5), Recientes (`RecentVideosQuery`, 38 KB / 5), Clips
(`VerticalVideoFeedQuery`, 35 KB / 5). Son pesadas: consultas propias con solo `id`, nombre, miniatura, duración y título
asociado. Tocar un video abre la ruta `trailer {videoId}` que ya existe (reproductor de `screen/media.js`).

### 4. Puerta de API KIMDb: tres llamadas nuevas

Solo se agregan (no rompe a nadie; ver «Cambiar una puerta» del protocolo):

- `watch { id: string, country: string? }` → `WatchOption[]`: `{ provider: string, category: string, url?: string,
  logo?: string, price?: string }`; `[]` si no hay; id inválido → error (`provider_failed`). Cacheado 6 h, compacto.
  **País (decisión del líder):** API KIMDb no tiene ajustes, así que el país va como entrada opcional: uno de
  `US CA GB ES MX` (los del ajuste de KIMDb; otro valor → error), por defecto `US`. Se manda en el encabezado
  `x-imdb-user-country` de **esa** petición (agregar a `gql`/`op` un `opts.country` que gane sobre el ajuste) y entra en
  la clave de caché, para que dos países no compartan respuesta.
- `fullCast { id: string, after: string? }` → `{ people: CastMember[], next: string? }`: `CastMember` =
  `{ id, name, image?, job: string, character?: string, episodes?: number }`, página de 50.
  **Paginación (resuelto en el código):** `FullCastAndCrewQuery` es **una sola conexión plana** (`title.credits(first,
  after)` con un `pageInfo`), cada nodo con su `category {id text}`, ya ordenada por oficio. `job` = `category.text`;
  `next` = el `endCursor` de IMDb tal cual. La pantalla `titleCast` usa la misma paginación: una lista con un encabezado
  cada vez que cambia `category`, y «Más» que agrega la página siguiente. `episodes` sale de `episodeCredits.total`.
- **Cómo se agregan (resuelto, como en las Tasks 1-2 de la puerta):** en `api/kino-plugin.json` →
  `provides.imdb.calls` (con `in`/`out`) y los tipos nuevos `WatchOption` y `CastMember` en `provides.imdb.types`. Sumar
  llamadas no cambia `apiVersion` ni rompe a nadie. KIMDb no lleva `provides`. Las exporta `src/door.js` como
  `proto_imdb_watch` / `proto_imdb_fullCast`; `tools/build-api.mjs` las agrega a la entrada y sus consultas a la tabla.

- `fromTmdb { tmdb: number, kind: string }` (`kind` `movie` | `series`) → `{ id: string }?`: el `tt…` de un título de
  TMDB, o `null` si Kino no lo conoce. Usa `kino.meta({ type, ids: { tmdb } })` (no `kino.tmdb`): Kino responde desde la
  misma caché que llena al mostrar la ficha, así que casi nunca sale una petición nueva a TMDB, y si sale va con la llave
  y los límites de Kino. Se guarda `tmdb → tt` 30 días (el vínculo no cambia); solo se guarda el id, nunca la respuesta
  de `kino.meta` (en series trae los episodios). Sin `kino.meta` (Kino viejo) → `null`. Aprobado por el dueño frente a
  aceptar `tmdb` en cada llamada (cambiaría la entrada de las 8).

El README de `api/` documenta las tres. API KIMDb sube a 1.1.0 y su build agrega las consultas nuevas a su tabla.

### 5. Recorte del KIMDb completo

`npm run build` usa el mismo recorte que `build:api`: la lista de consultas **se saca sola** buscando los `op("…")` en
`src/` (los nombres son siempre literales; un test lo garantiza: no hay `op(` con un nombre que no sea texto literal). El
build falla si falta una. Un test comprueba que el bundle trae exactamente esas. `build:api` usa la misma función con su
propia lista (o la sacada de lo que alcanza `door.js`; decisión del constructor).

### 6. Versiones

KIMDb 1.1.0 · API KIMDb 1.1.0. Paquetes en `dist/` con `npm run pack` y `node tools/pack.mjs api`.

## Restricciones

- Límites de pantalla de Kino que ya respeta el código: vm ≤ ~12 KB y ≤ 600 nodos por pantalla (`state.js`, `slim`,
  topes por ruta como `EP_MAX`, `PER_ROLE`), `PageView` ≤ 24 páginas. Las listas largas se paginan con «Más».
- Plazos: carga de pantalla ≤ 20 s en total; cada request con `timeoutMs` acorde (las secciones opcionales con `.catch`).
- Teléfono y TV con el mismo código (los helpers de `screen/ui.js`, foco D-pad como las pantallas existentes).
- Textos en español con su `textEn`, como el resto.
- Tests con cintas grabadas (`test/helpers.mjs`, `KINO_RECORD=1`), un archivo de test por módulo nuevo, siguiendo
  `test/screen-title.test.mjs` / `screen-person.test.mjs`.
- Commits como kinotvapp, sin `Co-Authored-By`.

## Lo que queda al constructor

Nombres internos y orden de las entradas en las grillas; qué campos exactos mostrar de cada consulta dentro de los
límites; qué eventos de premios entran (los que el test confirme con resultados); si Dónde verlo se carga en paralelo o
después; la forma de sacar la lista de consultas del build de API KIMDb.
