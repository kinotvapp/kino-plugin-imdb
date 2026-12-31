# Plugin KIMDb para Kino

Plugin personal que lleva el catálogo de IMDb a Kino.

## Qué hace

- **Superficies de Kino:** Inicio (filas de rankings y estrenos), exploración, fichas de película y serie (con nota IMDb en la ficha nativa), episodios, widget de inicio y resolución de tráileres.
- **Pantalla completa "KIMDb"** (menú y ajustes), con pestañas/páginas: rankings (Top 250, populares), estrenos y próximamente, **Explorar**, noticias, cines, fichas de título, personas y galerías. En el teléfono la barra inferior muestra 5 pestañas; Buscar se abre con el botón de búsqueda de la cabecera.
- **Explorar:** subgéneros, **Premios** (Óscar, Globos de Oro, BAFTA, Emmy, Cannes, SAG, Critics' Choice, Goya y Ariel, con un aviso en vivo durante las galas) y **Videos** (tráileres en tendencia, recientes y clips).
- **Ficha de título:** **Dónde verlo** (según el país de los ajustes) y subpantallas: reparto y equipo completos (en series, «Episodios de <persona>»), fechas de estreno, títulos alternativos, lugares de rodaje, frases promocionales, sinopsis completa (con aviso de spoilers), conexiones, versiones alternativas, créditos curiosos y preguntas frecuentes.
- **Ficha de persona:** citas, salarios, familia y otras obras.
- **Tráileres:** reproducción directa de los vídeos de IMDb (`video:<id>`). Además, Kino se los pide a KIMDb por su cuenta (exportación `trailer`), con todos sus tamaños y subtítulos:
  - para la ficha nativa de un título de KIMDb (Kino 1.0.0 o superior);
  - para el botón «Tráiler» del Inicio del teléfono, en títulos de otros plugins (Kino 1.2.0 o superior; `trailerByIds` en el manifiesto). Kino solo manda el tipo y el id de IMDb del título.
- **Fichas de títulos de otros plugins** (exportaciones `meta` y, desde Kino 1.2.0, `metaMany` para las filas del Inicio): póster, fondo, descripción, año, géneros, duración, notas y reparto, en español de Latinoamérica o en inglés, o como se ven en el país que escogiste en los ajustes. Con API KIMDb encendida, de las fichas y los tráileres de otros plugins se encarga ella (Kino 1.2.0 o superior).
- **Dónde ver** y **Cines** (según código postal y país).

## Requisitos

- Kino 0.9.99 o superior (`apiVersion` 39). Un Kino anterior a 1.0.0 ignora los tráileres para Kino; el resto funciona igual.
- No necesita cuenta ni secretos: solo accede a los hosts públicos de IMDb declarados en el manifiesto.

## Instalación

Búscalo por su nombre en **Plugins ▸ Agregar plugins**. Para instalar una copia hecha por ti:

1. Genera el paquete: `npm install && npm run pack` → `dist/imdb-1.3.0.kinoplugin`.
2. En Kino: Plugins > Agregar plugins > + (en la TV, Ajustes > Plugins > +) > **Importar plugin desde un archivo** y elige `dist/imdb-1.3.0.kinoplugin`.

## Ajustes

- **Código postal para Cines:** usado por la pestaña Cines.
- **País:** US, CA, GB, ES o MX.
- **Idioma de los datos:** Automático, Español o Inglés.

## Datos para otros plugins

Los datos de IMDb para otros plugins (fichas, tráileres, imágenes, actores) los entrega **API KIMDb**, un plugin aparte y sin interfaz (`api/`, repo `kinotvapp/kino-plugin-imdb-api`). KIMDb ya no abre la puerta `imdb`. Cómo usarla: `api/README.md`.

Desde la 1.3.0 es además un plugin de catálogo (`catalogOnly`): completa la ficha de cualquier título y da su tráiler con el mismo `meta`, `metaMany` y `trailer` de KIMDb (`src/api.js`), sin filas, búsqueda ni pantalla. Si están las dos, contesta ella y KIMDb calla sobre los títulos de otros plugins (`src/plugin.js`).

**API KIMDb se instala desde GitHub** (`kinotvapp/kino-plugin-imdb-api`): importado desde un archivo `.kinoplugin`, los demás plugins no lo encuentran (reciben `provider_missing`). El `.kinoplugin` de `dist/` es solo para desarrollo local.

Se regenera con `npm run build:api` y se empaqueta con `node tools/pack.mjs api` → `dist/imdbapi-1.3.0.kinoplugin`.

## Desarrollo

- `npm test` — pruebas con fixtures grabadas (sin red).
- `npm run build` — empaqueta `src/` en `plugin.js`, solo con las consultas GraphQL que el código usa.
- `node sdk/validate.mjs .` y `node sdk/run.mjs . <home|meta|resolve|screen> [args] [--device tv]` — validación y ejecución real contra IMDb.
- **Regenerar datos:** `npm run sync -- <carpeta del cliente de IMDb>`.
- **Regenerar fixtures:** `KINO_RECORD=1 node --test test/<archivo>.test.mjs`, archivo por archivo.

## Aviso

Uso personal. Los datos y marcas pertenecen a IMDb; este plugin no está afiliado a IMDb ni a Amazon.
