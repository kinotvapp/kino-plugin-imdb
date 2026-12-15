# Plugin IMDb para Kino — diseño

Fecha: 2026-12-15 · Estado: borrador para aprobación

## 1. Qué es y por qué

Un plugin de Kino que trae IMDb completo a la app, **solo para uso personal** del dueño, en **teléfono y TV**.
Parte de un cliente Python ya terminado y probado (`C:\Users\User\Downloads\imdb_client`): 212 consultas GraphQL
de la app oficial de IMDb que funcionan **sin cuenta**, con un ejemplo de variables probado para cada una. El plugin
debe aprovechar al máximo ese trabajo y **la mayor parte posible de la interfaz que ofrece el SDK de Kino**, con la
última versión del contrato.

Lo que el dueño quiere poder hacer desde Kino: explorar lo popular, rankings, taquilla, estrenos, noticias y cines; abrir
la ficha completa de cualquier título o persona (con tráileres que se reproducen dentro de Kino); y desde ahí saltar a
"Dónde verlo" en sus otros plugins. Además, que las fichas nativas de Kino muestren la nota y el reparto de IMDb.

Boceto aprobado (estructura): https://claude.ai/artifact/Uca74ezL99w223FdWyRnpp

## 2. Objetivos, no-objetivos, anti-objetivos

**Objetivos**
- Pantalla propia del plugin con: Inicio, Rankings, Noticias, Cines, Buscar; ficha de título; página de persona;
  subpantallas de detalle; galería; lector de noticias; tráileres reproducidos dentro de Kino.
- Integración con la UI nativa de Kino: filas en el Inicio de Kino, "Ver más", Categorías por género, nota/reparto de
  IMDb en las fichas de Kino de cualquier fuente (`meta`), widget de Android, ajustes.
- Funciona igual de bien en teléfono y en TV (una sola versión que se dibuja distinto según el dispositivo).
- Usa el contrato más nuevo: **apiVersion 39** (Kino 0.9.99).

**No-objetivos**
- Nada que necesite cuenta de IMDb (lista de seguimiento, calificar, reseñar, listas propias). Las 63 mutaciones y las
  40 consultas de cuenta ya están fuera del catálogo.
- Publicar en la tienda de Kino o en GitHub público. Es personal.
- El flujo del token WAF / `api.graphql.imdb.com` del Python: no hace falta, todo funciona por `caching.graphql`.
- Aparecer en la búsqueda general de Kino (ver §4, decisión).
- Notificaciones y trabajos en segundo plano (campanita). Se pueden sumar después.

**Anti-objetivos** (aunque "funcione", sería un fracaso)
- Que Kino ofrezca un tráiler como si fuera la película (p. ej. IMDb listado como fuente al buscar dónde ver algo).
- Que el plugin se marque "No responde": Kino lo desactiva tras 3 timeouts seguidos. Cada llamada debe terminar bien
  dentro de su plazo (search 15 s, el resto 20 s, `meta` 6 s).
- Romper o ensuciar la ficha nativa de Kino de títulos de otros plugins.
- Secretos en texto plano en el código (ver §6).

## 3. Restricciones (verificadas en la documentación y el código de Kino)

- **Runtime**: un único `plugin.js` (≤1 MB) módulo ES en QuickJS. Sin `setTimeout`, `fetch` global, `Buffer`, `require`,
  `Intl`; sí `URL`, `URLSearchParams`, `atob/btoa`, `TextEncoder`. Nada de red en el nivel superior del módulo.
- **Red**: solo `kino.fetch` a hosts declarados (https). 60 peticiones por llamada, 6 en paralelo, cuerpo ≤5 MB,
  `timeoutMs` ≤30 s. Kino quita `Accept-Encoding`, `Host`, `Cookie2`. Las imágenes (pósters, fotos) no pasan por hosts.
- **Pantallas** (`screen`, apiVersion 14+): profundidad ≤10, ≤600 nodos, ≤500 ítems por lista, ≤1000 títulos por árbol
  (≤60 por rail/grid dentro de un scroll), estado ≤64 KB, texto ≤2000 caracteres por nodo, 20 s por llamada.
  No hay: estrellas/rating widget, rich text, gráficos, pull-to-refresh, date pickers.
- **Video en pantalla** (`video`, apiVersion 36): solo contenido del propio plugin (`source:{ref}` que Kino resuelve con
  el `resolve` del plugin); uno por pantalla.
- **`catalogOnly` bloquea los tráileres**: a un plugin `catalogOnly` Kino nunca le llama `resolve`
  (`C:\dev\kino-app\...\PluginContentSource.kt:483-487`), y el video de pantalla pasa por ese mismo resolve
  (`ScreenVideoView.kt:151`). Por eso este plugin **no** es `catalogOnly`.
- **Búsqueda como fuente**: si un plugin no-`catalogOnly` declara `search`, Kino lo consulta como fuente al buscar dónde
  ver un título (`PluginContentSource.kt:242-248`). Por eso **no** se declara la capacidad `search`.
- **Instalación**: por archivo `.kinoplugin` (Importar plugin desde un archivo). Con esa vía los secretos sellados no
  funcionan (`docs/plugin-files.en.md:32-36`).
- **Contrato**: requisito base `resolve` + (`search` o `home`) → se cumple con `resolve` + `home`.
- **Datos de IMDb**: aviso de IMDb en cada respuesta de que no permite uso público/comercial. Uso personal: aceptado.

## 4. Enfoques considerados

1. **Plugin de catálogo puro (`catalogOnly`)**: todo título abre la ficha nativa con "Buscar dónde verlo"; aparece en la
   búsqueda general. Pero los tráileres solo se abren en el navegador (en TV, un QR). Descartado: en TV no sirve.
2. **Un plugin que reproduce, sin capacidad `search`** — **ELEGIDO por el dueño.** Tráileres dentro de Kino en teléfono
   y TV; los títulos abren una ficha propia más rica que la nativa (reparto con foto que navega a personas, trivia,
   premios, galería…) con un botón "Dónde verlo" (`go.titleByIds{imdb}`) a la ficha nativa con todas las fuentes. `meta`
   sigue enriqueciendo las fichas nativas. Costo aceptado: IMDb no sale en la caja de búsqueda general de Kino; se busca
   dentro del plugin.
3. **Dos plugins** (catálogo + uno solo de tráileres): todo, incluida la búsqueda general, pero dos instalaciones y no
   está comprobado que un plugin importado desde archivo pueda abrir la pantalla del otro. Descartado.

## 5. Diseño

### 5.1 Repositorio y construcción
- Carpeta: `C:\dev\kino-plugin-imdb` (repo git local, sin remoto).
- Fuente en `src/` (módulos ES), empaquetado a un solo `plugin.js` (como `C:\dev\xuper\kino-plugin-xuper`: esbuild
  `--bundle --format=esm`). El catálogo de consultas (`imdb_operations.json`, ~296 KB) y los ejemplos
  (`imdb_examples.json`, ~24 KB) se copian del cliente Python a `src/data/` y se incluyen en el bundle.
- Kit del SDK: copiar `sdk/`, `contract.json` y `kino.d.ts` de `C:\dev\kino-plugin-sdk` (contrato 39).
- Empaquetado `.kinoplugin` para instalar (como `tools/pack.mjs` de xuper).
- `docs/research/` ya contiene la investigación: `kino_sdk_docs.md`, `kino_app_host.md`, `kino_plugins_ref.md`,
  `schema_types.json` (enums e inputs del esquema sacados del APK), `overrides.json` y `pasada.py` (cómo se probaron
  las 212 consultas).

### 5.2 Manifest (`kino-plugin.json`)
- `id: "imdb"`, `name: "IMDb"`, `apiVersion: 39`, `entry: "plugin.js"`, icono propio (PNG ≤128 KB).
- `hosts`: `caching.graphql.imdb.com`, `v3.sg.media-imdb.com`, `imdb-video.media-imdb.com` (tráileres).
- `capabilities`: `home`, `browse`, `episodes`, `resolve`, `meta`, `screen`, `homeWidget`, `storageLarge`
  (`categories()` es un export, no una capacidad). **Sin** `search`, **sin** `catalogOnly`. `episodes` es obligatorio
  porque las tarjetas de título (`titleCard`, filas del Inicio) solo aceptan series si el plugin lo declara
  (`screen-components.en.md:1619`); además da temporadas/episodios desde IMDb.
- `screen`: `{label:"IMDb", menuOpens:"screen", opensFrom:["menu","settings"]}`.
- `theme`: acento amarillo IMDb `#F5C518` sobre oscuro.
- `settings`: código postal y país (para Cines), idioma de los datos (auto / es / en).

### 5.3 Capa de datos (port del Python)
- `gql(query, variables)`: POST JSON a `https://caching.graphql.imdb.com/` con las cabeceras del Python
  (`x-imdb-client-name: imdb-app-android`, `x-imdb-client-version: 9.3.8.109380300`, `x-imdb-user-language`,
  `x-imdb-user-country`, `content-type: application/json`) más un `x-amzn-sessionid` anónimo
  (`NNN-NNNNNNN-NNNNNNN`, generado una vez y guardado en `kino.storage`). Sin él fallan FanFavorites, TopPicks, Privacy*.
- `op(name, variables)` = `gql(OPERATIONS[name], variables)` (texto completo, no hash: 18 consultas no tienen el hash
  registrado en `caching.graphql`).
- Búsqueda: endpoint de sugerencias `v3.sg.media-imdb.com/suggestion/a/<q>.json` (rápido, como el Python) +
  `MainSearchQuery` para resultados completos (títulos y personas).
- Errores de GraphQL con datos parciales se aceptan (hay campos como `userRating` que piden cuenta y vuelven
  FORBIDDEN sin romper el resto). Errores sin datos → `kino.error(...)` con `userMessage` en español.
- Caché en `kino.storage` con TTL para listas y fichas, para ir rápido y respetar 60 peticiones/llamada.
- Consultas de una ficha: varias en paralelo (≤6 a la vez), o una consulta GraphQL compuesta a mano con `gql`
  cuando junte varios bloques en una sola petición (el servidor acepta consultas libres; los nombres de campos se
  sacan de `imdb_operations.json`).

### 5.4 Superficies nativas de Kino
- `home()`: filas "IMDb · Más populares", "Taquilla del fin de semana", "Tráileres en tendencia", "Próximos estrenos",
  cada una con `ref` para "Ver más". Ítems con `ids.imdb`, póster, backdrop, nota, año, géneros, y que **al tocarlos
  abran la ficha del plugin** (no la nativa, cuyo "Reproducir" daría el tráiler) — vía `open: { screen: { args } }`
  del ítem; la pantalla lee `route.args` en su evento `open` (verificado: docs `ai.en.md:96`, `changelog.en.md:263`).
- `browse(ref, cursor)`: listas paginadas (populares, Top 250, taquilla, por género) con cursor.
- `categories()`: géneros de IMDb como mosaicos que abren `browse`.
- `meta(query)`: con `ids.imdb` (o `ids.tmdb` → `/find`), una sola petición: nota IMDb (`ratings[{source:"imdb"}]`,
  Metascore como `metacritic`), reparto (≤20 con foto y personaje), sinopsis, póster/backdrop. ≤6 s.
- `resolve(ref)`: solo refs de video (`vi…`) → `VideoPlaybackQuery` → `Stream` MP4 de mayor calidad ≤1080p (o HLS),
  con `expiresInSeconds` (las URLs vienen firmadas con `Expires`) y subtítulos si IMDb da captions. Cualquier otro ref →
  `kino.error("not_found", …, {userMessage:"IMDb no tiene la película, solo información y tráileres"})`.
- `widget()`: 6 títulos más populares.
- `episodes(ref)`: para series, temporadas y episodios (con nota por episodio) desde IMDb; los episodios no se
  reproducen (`resolve` de un episodio → `not_found` con el mismo mensaje).

### 5.5 Pantalla propia
Rutas (cada una una vista pura de `screen(ctx)` según `state`/`route`; datos cargados en `screenEvent` y cacheados):
- **Inicio**: tráiler destacado en tendencia (carrusel `PageView` en teléfono / cabecera con `focusData` en TV) y filas:
  populares, taquilla, próximos estrenos, favoritos de los fans, nacidos hoy, en Prime Video, tráileres, noticias.
- **Rankings**: chips Top 250 películas · Top 250 series · Más populares (pelis/series) · Taquilla · Personas populares.
- **Noticias**: categorías (enum `NewsCategory`), lista paginada, lector del artículo (`NewsArticleQuery`) con enlace
  externo vía `go.url`.
- **Cines**: salas cerca del código postal del ajuste (`NearbyTheatersQuery`) → horarios por sala
  (`ShowtimesByTheaterQuery`); desde una ficha, horarios de ese título (`ShowtimesByTitleQuery`).
- **Buscar**: campo de texto, resultados de títulos y personas.
- **Ficha de título**: cabecera (backdrop, título, año, duración, géneros, nota/votos, puesto Top 250, Metascore,
  premios), botones Ver tráiler (`video`), **Dónde verlo** (`go.titleByIds{imdb,kind}`), Videos, Galería; sinopsis,
  dirección, reparto (tocar → persona), y entradas a: trivia, premios, reseñas (usuarios + crítica), taquilla y ficha
  técnica, guía para padres, idiomas/palabras clave, más como esta, noticias, listas que la incluyen; en series,
  temporadas y episodios con nota por episodio.
- **Persona**: foto, profesiones, nacimiento, premios, "Conocido por", filmografía por rol, trivia, galería, videos,
  noticias.
- **Galería** (visor de imágenes `PageView`), **Videos** (lista → reproduce en `video`), **Lista de usuario**.
- **Teléfono vs TV** (`ctx.device`): teléfono con pestañas y scroll vertical; TV con barra lateral, `Scaffold.immersive`,
  cabecera tipo ficha que cambia con el foco (`focusData`/`focusSlot`), tarjetas grandes.
- Navegación interna con `route {push}` / `{pop}`; el estado guarda solo ids y ruta (≤64 KB).
- Dentro de la pantalla, las filas y grillas de títulos se arman con `titleCard` sueltos (aspecto nativo, foco de TV)
  con `onTap` = evento de navegación a la ficha del plugin: `titleRail`/`titleGrid` no aceptan toque por ítem (abren la
  ficha nativa o, con `open:{screen}`, reinician la pantalla y pierden el contexto). Verificado en
  `screen-components.en.md:1591-1692`.
- `screen()` es una vista pura sin red (`screens.en.md:129`): los datos se cargan en `screenEvent` (evento reservado
  `open` y eventos de navegación) y viajan en el estado como modelos de vista compactos; el estado (≤64 KB) descarta los
  más viejos cuando crece; el detalle completo se cachea en `kino.storage`.

Consultas por bloque (nombres en `imdb_operations.json`; variables de ejemplo en `imdb_examples.json`):
TopMeterTitles/Names, TitleChartRankings, TopGrossingReleases, FanFavorites, ComingSoon, BornToday,
TopTrendingVideoTrailers, StreamingPicks/Providers, NewsByCategory, NewsArticle, NearbyTheaters,
ShowtimesByTheater/Title, MainSearch, AdvancedTitleSearch, TitleReduxOverview, TitleDetails, TitleStoryline,
TitlePrincipalCredits, FullCastAndCrew, TitleTrivia, TitleAwards(+Summary), TitleUserReviews(+Summary),
TitleCriticsReviewSummary, TitleParentsGuideSummary/Full, TitleBoxOfficeSummary, TitleTechnicalSpecifications,
TitleKeywords, TitleSpokenLanguages, TitleImages, TitleVideos, TitleRelatedNews, RelatedUserLists,
EpisodeRatingsSpotlightSeasons/Episodes, NameOverview, NameRecommendedFilmography, NameAwards(+Summary), NameTrivia,
NameRelatedNews, UserList, VideoPlayback(+Batch), y `gql` a mano para "más como esta" (`moreLikeThisTitles`).
Los enums (p. ej. tipos de ranking, categorías de noticias) se toman de `docs/research/schema_types.json` o del APK.

### 5.6 Idioma
Textos de la interfaz en español con inglés (`text`/`textEn`, según `kino.lang`). Idioma de los datos de IMDb según el
ajuste (auto = el de Kino).

## 6. Secretos
El plugin **no tiene secretos**: IMDb no pide clave ni token y el id de sesión es aleatorio. Regla si alguna vez
aparece uno: se sella con el SDK (`node sdk/seal.mjs --repo USER/REPO --name <nombre>`, `secrets` en el manifest,
`kino.secret("<nombre>")` en el código) y entonces el plugin debe instalarse desde un repo de GitHub, porque los
secretos sellados no viajan en un `.kinoplugin`. Nunca en el código, el manifest ni los logs.

## 7. Cómo se comprueba
- `node sdk/validate.mjs . --run <fn>` sin errores para cada export.
- `node sdk/run.mjs .` de `home`, `browse`, `categories`, `meta tt0133093`, `resolve <vi…>`, `widget`, `screen` y
  `screenEvent` (teléfono y `--device tv`) contra IMDb real.
- `node --test` con fixtures grabados (`--record` / `--replay`) para que los tests no dependan de la red.
- La capa de datos usa los ejemplos de `imdb_examples.json`: toda consulta que el plugin use debe existir en el
  catálogo y responder con datos (el `selftest` del Python sigue siendo el oráculo de si IMDb cambió).
- Prueba en dispositivo: instalar el `.kinoplugin` en Kino del teléfono (Redmi) y en una TV/emulador de TV; recorrer
  Inicio, Rankings, Noticias, Cines, Buscar, una ficha de película, una de serie con episodios, una persona, la
  galería, un tráiler en reproducción (teléfono y TV), "Dónde verlo", las filas del Inicio de Kino, una ficha nativa con
  la nota de IMDb y el widget.

## 8. Lo que queda a criterio de quien construye
Los árboles de nodos exactos de cada pantalla, los TTL de caché, qué consulta usar cuando dos sirven para lo mismo,
el diseño del icono, la organización de módulos en `src/`, y el apiVersion de cada nodo usado (todo cabe en 39).
