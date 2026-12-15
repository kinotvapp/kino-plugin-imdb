// Shared by both builds: which ops the code uses, and an esbuild plugin that trims the data tables to them.
import { readdirSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
export const API_OPS = ["NameOverviewQuery", "TitleImagesQuery", "NameImagesQuery", "VideoPlaybackQuery", "TitleWatchOptionsByCategoryQuery", "FullCastAndCrewQuery"];

function* walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) { if (e.name !== "data") yield* walk(p); } else if (p.endsWith(".js")) yield p;
  }
}

export function usedOps(dir = "src") {
  const names = new Set();
  for (const f of walk(resolve(root, dir))) for (const m of readFileSync(f, "utf8").matchAll(/\bop\(\s*"(\w+)"/g)) names.add(m[1]);
  return [...names].sort();
}

export function trimPlugin(names) {
  const tables = ["operations", "examples"].map((n) => resolve(root, `src/data/${n}.js`));
  return {
    name: "trim-tables",
    setup(b) {
      b.onLoad({ filter: /data[\\/](operations|examples)\.js$/ }, async (a) => {
        if (!tables.includes(a.path)) return;
        const full = (await import(pathToFileURL(a.path).href)).default;
        const out = {};
        for (const k of names) {
          if (!(k in full)) throw new Error(`${k} no existe en ${a.path}`);
          out[k] = full[k];
        }
        return { contents: `export default ${JSON.stringify(out)};`, loader: "js" };
      });
    },
  };
}
