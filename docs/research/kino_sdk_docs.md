# SDK de plugins Kino — web publicada (https://kinotvapp.github.io/kino-plugins/en/ = B), revisado 2026-12-15

## Versión
- apiVersion máx 39 = Kino 0.9.99 (B+reference/ contract.json; manifest; AGENTS.md). Textos viejos en la web:
  B+contract/ dice "1 to 37", llms.txt "1 to 36", B+customize/ "sin screens/notifications/jobs" — prevalece contract.json.
- Sin campo de versión mínima: apiVersion implica la versión de Kino (apiVersionFromApp: 6=0.9.50 … 14=0.9.74,
  15=0.9.77, 31-34=0.9.93, 35=0.9.94, 36=0.9.95, 37=0.9.96, 38-39=0.9.99). Regla: declarar la más baja que cubra lo usado;
  funciones nuevas sin subir base vía "enhancements": {"14":{…}}.

## Manifest (kino-plugin.json ≤16 KB, raíz)
Obligatorios: id ^[a-z0-9][a-z0-9-]{1,39}$ (inmutable; reservados live, local, unknown, plugin, own, kino…), name 1–40,
version semver sin -beta, apiVersion 1–39, entry "plugin.js" (≤1 MB, sin ./), hosts (≥1), capabilities.
Opcionales: description ≤300, author ≤60, homepage, icon PNG cuadrado ≤128 KB, color, categories, discoverable,
catalogOnly, settings, section/theme (6), screen/jobs/enhancements (14), …; permissions vacío (cualquier nombre se rechaza).

## Runtime
JS ES module en QuickJS sandbox. NO: setTimeout, Buffer, process, require, fetch, AbortController, structuredClone,
crypto global, Intl. SÍ: URL, URLSearchParams, atob/btoa, TextEncoder/Decoder, console. Un solo archivo (esbuild si hay
src/). Nada de red en el top level (carga sin red, 10 s).
Kit: sdk/ (validate.mjs, run.mjs, init.mjs, seal.mjs) + contract.json + kino.d.ts; github.com/kinotvapp/kino-plugin-sdk.
Instalar: Ajustes ▸ Plugins → owner/repo[@tag] o URL https del kino-plugin.json.

## Exports / capacidades
search(query{q,type,season,episode,tmdbId,year,originalTitle,altTitles,cursor,within})→Item[]|Page (15 s, 100)
home()→Row[] (20×60, caché 6 h) · browse(ref,cursor)→{items,next} · episodes(ref)→{series,episodes,seasons}
resolve(ref)→Stream (20 s) · details(ref)→SeriesInfo (api 8) · meta(query)→{title,overview,poster,backdrop,logo,year,
genres,runtimeMinutes,episodes,ratings≤6,cast≤20} (6 s) · section({tab})→{tabs≤8,tab,hero{title,text,image},rows} ·
categories()→[{id,title,ref,art}] ≤24 · settingsStatus/action/validateSettings · screen(ctx)/screenEvent(ev) (14) ·
job (14) · widget()→{title,items≤6} (homeWidget 35) · notifications (15).
Requisito: resolve + (search|home), salvo catalogOnly (necesita home/browse/search/meta; prohíbe download/drm/channels/
browser:true; para Kino ≤0.9.53 mantener resolve que lance kino.error("not_found",…,{userMessage})).
Item = {id, ref, title, kind movie|series|live|music|podcast, year, poster, backdrop, overview, lang, quality,
originalTitle, genres≤5, rating 0–10, runtimeMinutes, ids{tmdb, imdb ^tt\d{5,10}$}, badges≤3, adult}.
Row {id,title,items,ref?,genre?} · Page {items,next} · SeriesInfo {title,poster,backdrop,overview,ids,genres,year,rating,
runtimeMinutes} · Episode {season,number,ref,title,still,overview,airDate,runtimeMinutes} · Season {id,ref,title,number,current}.
Prioridad ficha: sinopsis/año/géneros TMDB→item→details→AniList→meta; poster/backdrop item→details; score TMDB→item→details;
cast/tagline/directores/certificación solo TMDB (cast después de meta, solo nombres); logo y ratings item→meta
(source imdb|tmdb|rottentomatoes|metacritic|letterboxd|mal|anilist|trakt).
Errores: kino.error(code,msg,{userMessage ≤160, español, sin enlaces}); códigos auth_required, not_found, unavailable,
rate_limited, geo_blocked.
NO documentado: kind "person", campo tráiler, tipo noticia, rankings fuera de filas.

## UI
Sin screens: filas Inicio, "Ver más", búsqueda, sección propia (sidebar TV ≤3 plugins / chip móvil; tabs, hero, rows),
Categorías, ficha nativa, theme/appThemes, ajustes, panel y slot del reproductor, widget, campana.
Screens (14): manifest screen {label 1–20, labelEn, icon, menuOpens section|screen|both, opensFrom [menu,settings]}.
screen({state,route,device phone|tv|desktop,size,lang,caps,…})→árbol; screenEvent({name,arg,value,state,route})→
{state, toast, dialog, sheet, menu, ui, go, route{push,params}|{pop}, focus, close, config, share, stream}; evento open.
Layout: Column, Row (12 col), Stack, Card, Spacer, Divider, SingleChildScrollView, GridView, ListView (lazy ≤500,
onEndReached), TabBar, ExpansionTile, steps, Scaffold (immersive), AppBar (mergeWithKinoBar), NavigationBar, PageView
(≤24, carrusel, autoPlayMs), pages, video (36: source {ref}|{channel} del propio plugin, uno por pantalla), ListTile.
Contenido: Text (hero,h1–h5,p,caption,label; time relative), Image (https; aspect 16:9|2:3|1:1|banner; headers solo hosts),
Icon (50), Badge, CircleAvatar, MaterialBanner, progress, Skeleton, QrImage, DataTable (≤200×20), emptyState, errorState.
Kino: titleCard, titleRail (Ver más, onEndReached), titleGrid (cols 1–8), heroCard (image, logo, ≤2 botones) — tocar abre
la ficha de Kino. Acciones: botones, FAB, Chips (≤500, multiple), onTap/onLongPress/onSwipe. Formularios: TextField,
Dropdown, Radio, Checkbox, Switch, Slider, settings. Overlays: dialog, sheet, menu.
go: title, play, search(scope all), browse, section, categories, screen{route,args}, titleByIds{imdb|tmdb,kind,season,
episode} (ficha nativa con todas las fuentes), url{href https} (confirmación / QR en TV), copy, episode, plugin…
TV (35): focusData/focusSlot (backdrop, logo, title, subtitle, play).
NO hay: pull-to-refresh, autocomplete, date pickers, rating/estrellas, rich text, gráficos.
Límites: profundidad 10, 600 nodos, 500 ítems/lista, 1000 títulos/árbol (60 por rail dentro de scroll), estado 64 KB,
texto 2000, 20 s por llamada.
Ejemplos: kinotvapp/kino-plugin-ui-gallery, kino-plugin-news, kino-plugin-cine-trivia, kino-plugin-tmdb,
kino-plugin-sdk/examples/video-screen.

## API kino
fetch(url,{method,headers,body string|{json}|{form}|{base64},redirect,cookies,timeoutMs≤30000,maxBytes})→
{ok,status,url,headers,text(),json(),base64(),truncated}; solo https a hosts; 60/llamada, 6 simultáneas, 5 MB, 1 MB req;
Kino quita Accept-Encoding, Host, Cookie2…; UA "Kino/<v> (plugin <id>)". Imágenes no pasan por hosts.
cookies por plugin; storage 256 KB (ttl ≤30 d); storageLarge 16 MB; catalog SQLite; config; secret; log; crypto (hash,
hmac, aes, pbkdf2, uuid…); html.select; rank; sleep ≤5 s; lang; device; meta() 30/min; tmdb(path) 40/10 s (incl. /person,
/find; sin clave ni host); ai.ask; notifications; plugins.call; image.thumbnail.
Límites: 64 MB memoria; search 15 s, resto 20 s, meta 6 s; 3 timeouts seguidos ⇒ "No responde"; respuesta ≤2 M chars;
llamadas a un plugin en serie.

## Publicación / stores
Repo público no-fork, topic kino-plugin, description, manifest válido en raíz; subir version; hosts nuevos ⇒ re-aprobación.
Reglas: no eludir DRM, no captchas, 18+ marcado adult, userMessage en español sin enlaces/pedidos de dinero.
