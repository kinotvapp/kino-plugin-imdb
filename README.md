# Plugin KIMDb para Kino

Plugin personal que lleva el catálogo de IMDb a Kino.

## Qué hace

- **Superficies de Kino:** Inicio (filas de rankings y estrenos), exploración, fichas de película y serie (con nota IMDb en la ficha nativa), episodios, widget de inicio y resolución de tráileres.
- **Pantalla completa "KIMDb"** (menú y ajustes), con pestañas/páginas: rankings (Top 250, populares), estrenos y próximamente, noticias, cines, fichas de título, personas y galerías.
- **Tráileres:** reproducción directa de los vídeos de IMDb (`video:<id>`).
- **Dónde ver** y **Cines** (según código postal y país).

## Requisitos

- Kino 0.9.99 o superior (`apiVersion` 39).
- No necesita cuenta ni secretos: solo accede a los hosts públicos de IMDb declarados en el manifiesto.

## Instalación

1. Genera el paquete: `npm install && npm run pack` → `dist/imdb-1.0.8.kinoplugin`.
2. En Kino: Ajustes > Plugins > Agregar > **Importar plugin desde un archivo** y elige `dist/imdb-1.0.8.kinoplugin`.

## Ajustes

- **Código postal para Cines:** usado por la pestaña Cines.
- **País:** US, CA, GB, ES o MX.
- **Idioma de los datos:** Automático, Español o Inglés.

## Datos para otros plugins

Los datos de IMDb para otros plugins (fichas, tráileres, imágenes, actores) los entrega **API KIMDb**, un plugin aparte y sin interfaz (`api/`, repo `kinotvapp/kino-plugin-imdb-api`). KIMDb ya no abre la puerta `imdb`. Cómo usarla: `api/README.md`.

**API KIMDb se instala desde GitHub** (`kinotvapp/kino-plugin-imdb-api`): importado desde un archivo `.kinoplugin`, los demás plugins no lo encuentran (reciben `provider_missing`). El `.kinoplugin` de `dist/` es solo para desarrollo local.

Se regenera con `npm run build:api` y se empaqueta con `node tools/pack.mjs api` → `dist/imdbapi-1.0.0.kinoplugin`.

## Desarrollo

- `npm test` — pruebas con fixtures grabadas (sin red).
- `npm run build` — empaqueta `src/` en `plugin.js`.
- `node sdk/validate.mjs .` y `node sdk/run.mjs . <home|meta|resolve|screen> [args] [--device tv]` — validación y ejecución real contra IMDb.
- **Regenerar datos:** `npm run sync` (lee desde `C:/Users/User/Downloads/imdb_client`).
- **Regenerar fixtures:** `KINO_RECORD=1 node --test test/<archivo>.test.mjs`, archivo por archivo.

## Aviso

Uso personal. Los datos y marcas pertenecen a IMDb; este plugin no está afiliado a IMDb ni a Amazon.
