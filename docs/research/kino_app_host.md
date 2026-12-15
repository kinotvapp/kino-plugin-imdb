# Kino app: cómo aloja y pinta plugins (informe del explorador, 2026-12-15) — todo en C:\dev\kino-app

## Runtime y versión
- QuickJS (quickjs-kt 1.0.0-alpha13), app\build.gradle.kts:767; PluginRuntime.kt:536 (call :575), pool PluginRuntimePool.kt:212.
- API `kino` en app\src\main\resources\plugin\prelude.js (objeto :1796-1840) + web.js; host DefaultPluginHost.kt:31.
- PluginManifest.kt:436 SUPPORTED_API = 39 (Kino 0.9.99); constantes por feature (SCREEN_API_VERSION=14 :469,
  HOME_WIDGET_API_VERSION=35 :533); CAPABILITIES lista cerrada de 45 (:1348).
- docs\plugins\contract.json maxApiVersion 39 + apiVersionFromApp; README.md:268 tabla de qué añade cada apiVersion;
  `enhancements` (README:300) pide features sin subir la base.

## Contrato (docs\plugins\README.md:3752-3840, kino.d.ts)
Exports: search, home, browse, episodes, resolve, details, meta, section, categories, screen/screenEvent, …
PluginOutput.kt:
- PluginItem :8 — id, ref, title, kind (movie|series|live|music|podcast), year, poster, backdrop, overview, lang, quality,
  originalTitle, genres(≤5), rating(0-10), runtimeMinutes, tmdbId, imdbId (tt\d{5,10}), badges(≤3), adult, open:{screen}.
- PluginRow :48 — id, title, items, ref (⇒ "Ver más"), genre, genreLabel, open.  PluginPage :62 — items, next.
- PluginSeriesInfo :69 (episodes().series y details()) — title, poster, backdrop, overview, tmdbId, imdbId, genres, year,
  rating, runtimeMinutes, malId, anilistId, kitsuId.
- PluginEpisode :78 — season, number, ref, title, still, overview, airDate, runtimeMinutes. PluginSeason :92.
- PluginStream :199 — url, mime, headers, subtitles, durationMs, …   PluginSubtitle :108.
- Límites README:4026-4039: id ^[A-Za-z0-9._~-]{1,128}$, 100 ítems por búsqueda/página, home 20 filas × 60.
- PluginSectionOutput.kt: SectionTab(id,label), SectionHero(title,image,text), Section(tabs≤8,tab,hero,rows),
  Category(id,title,art,ref,adult) (≤24).
- PluginTitleMeta.kt: TitleMetaQuery(type, imdb, tmdb, …, lang) :15; TitleMeta :56 — title, overview, poster, backdrop,
  year, genres, runtimeMinutes, episodes, logo, ratings[{source,value}] (imdb, tmdb, rottentomatoes, metacritic,
  letterboxd, mal, anilist, trakt; ≤6), cast[{name,character,photo}] (≤20).
- No hay DTO de filtros: section.tabs, categories(), scopedSearch, o Chips/Dropdown/BottomSheet en pantalla propia.
- Settings (README:307-372): text, url, password, toggle, select, list, section, status, action, qr, link, help.

## UI nativa que alimenta un plugin
- Inicio teléfono HomeScreen.kt:130 / PluginRowView.kt:47; TV TvHomeRows.kt:881; Hero PluginHero.kt:28 (backdrop, ★rating).
- "Ver más" RowBrowseScreen.kt:33 (Row.ref + browse). Búsqueda SearchScreen.kt:121 (agrupada por plugin, color).
- Sección propia PluginSectionScreen.kt:56 (manifest.section + section({tab}) → tabs/hero/rows, manifest.theme).
- Categorías CategoriesScreen.kt:66 (categories() mosaicos con art).
- Ficha TitleInfoScreen.kt:137 / TvTitleInfoScreen.kt:222; composeTitleInfo TitleInfo.kt:181-214.
  backdrop (item/details/meta), logo (meta.logo o TMDB), chips ★ + meta.ratings ("IMDb 8.8"), año, duración,
  géneros, sinopsis, "Reparto:" (TMDB o meta.cast), temporadas/episodios (episodes()).
  CastRow con fotos / galería / similares: SOLO TMDB (TitleExtrasSections.kt:70-207); un plugin solo los activa
  dando ids.tmdb/imdb.
- NO hay pantalla de persona (reparto no clicable) ni tráiler en la app.
- Ajustes PluginConfigScreen.kt; campanita PluginNoticesBell.kt:132; panel/slot del reproductor; widget de inicio.

## Pantallas declarativas (capacidad screen, api 14+)
Host PluginScreenHost.kt:156 / TvPluginScreenHost.kt; árbol PluginScreenTree.kt:87; catálogo README:7671-7724 + docs\plugins\ui.md.
Widgets: Column, Row, Stack, Card, Grid, ListView (paginado), Text, Image (headers), Badge, Chips, TabBar,
ExpansionTile, DataTable, PageView, pages, Scaffold/AppBar/NavigationBar, ListTile, CircleAvatar,
popup/AlertDialog/BottomSheet/Menu, Form/TextField/Dropdown/Slider, QrImage, Skeleton, emptyState/errorState,
MaterialBanner, settings. Nativos Kino: titleCard, titleRail, titleGrid, heroCard (image, logo, 2 botones), Image,
video (api 36; SOLO {channel} o {ref} del propio plugin, ui.md:871-888 → se resuelve con resolve(ref)).
TV: focusData/focusSlot (api 35).
go: title, play, search (scope "all"), browse, section, categories, screen{route,args},
titleByIds{imdb|tmdb,kind,season,episode} (abre ficha nativa con todas las fuentes), url{href} (navegador tras
confirmar / QR en TV), episode, copy, installPlugin, plugin.
Respuesta de evento (README:7930-7951): state, toast, dialog/sheet/menu, ui, go, route push/pop, focus, close, config, share.
Límites: 1000 títulos por árbol, estado 64 KB.

## API kino
fetch (solo https a hosts, o fetchHosts:"any"; GET/POST, headers, body json/form/base64, cookies, timeoutMs, maxBytes;
60 peticiones/llamada, 5 MB, 6 en paralelo; UA "Kino/<v> (plugin <id>)"); cookies por plugin; storage 256 KB (ttl)
(16 MB con storageLarge); kino.catalog SQLite; config; log; error(code,msg,{userMessage}); html.select; crypto; secret;
sleep; lang; device; meta(); tmdb(path) sin llave (incl. /person, /find); image.thumbnail; browser; visualBrowser;
notifications; shared; library; ai.ask; plugins.call; schedule + job.

## Ejemplos
C:\dev\kino-app\plugins\: poster-pro (solo meta, catalogOnly), mega-catalogo (meta+screen), movies (section), tmdb,
cine-trivia (solo screen), archive-org. plugins\sdk (kit Node). docs\plugins\examples\: screen-news, screen-gallery
(todos los widgets), video-screen. docs\plugins\ui.md + ui-img\*.png. Fixtures docs\plugins\fixtures\.
C:\dev\kino-light no aloja plugins.
