// Builds api/plugin.js: only the imdb door, with the data tables trimmed to API_OPS.
import { build } from "esbuild";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const API_OPS = ["NameOverviewQuery", "TitleImagesQuery", "NameImagesQuery", "VideoPlaybackQuery", "TitleWatchOptionsByCategoryQuery", "FullCastAndCrewQuery"];
const root = resolve(import.meta.dirname, "..");
const door = resolve(root, "src/door.js").replace(/\\/g, "/");
const six = ["search", "title", "cast", "trailer", "images", "person", "watch", "fullCast", "fromTmdb"].map((n) => "proto_imdb_" + n);
const tables = {
  [resolve(root, "src/data/operations.js")]: "src/data/operations.js",
  [resolve(root, "src/data/examples.js")]: "src/data/examples.js",
};

const trim = {
  name: "trim-tables",
  setup(b) {
    b.onResolve({ filter: /^api-entry$/ }, () => ({ path: "api-entry", namespace: "virt" }));
    b.onLoad({ filter: /.*/, namespace: "virt" }, () => ({ contents: `export { ${six.join(", ")} } from "${door}";`, resolveDir: root }));
    b.onLoad({ filter: /data[\\/](operations|examples)\.js$/ }, async (a) => {
      if (!tables[a.path]) return;
      const full = (await import(pathToFileURL(a.path).href)).default;
      const out = {};
      for (const k of API_OPS) {
        if (!(k in full)) throw new Error(`${k} no existe en ${tables[a.path]}`);
        out[k] = full[k];
      }
      return { contents: `export default ${JSON.stringify(out)};`, loader: "js" };
    });
  },
};

const outfile = resolve(root, "api/plugin.js");
const r = await build({ entryPoints: ["api-entry"], bundle: true, format: "esm", target: "es2020", outfile, plugins: [trim], logLevel: "warning", metafile: true });
copyFileSync(resolve(root, "icon.png"), resolve(root, "api/icon.png"));
console.log(`api/plugin.js: ${Object.values(r.metafile.outputs)[0].bytes} bytes`);
