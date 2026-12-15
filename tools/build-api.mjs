// Builds api/plugin.js: only the imdb door, with the data tables trimmed to API_OPS.
import { build } from "esbuild";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { API_OPS, trimPlugin } from "./trim-ops.mjs";

const root = resolve(import.meta.dirname, "..");
const door = resolve(root, "src/door.js").replace(/\\/g, "/");
const six = ["search", "title", "cast", "trailer", "images", "person", "watch", "fullCast", "fromTmdb"].map((n) => "proto_imdb_" + n);
const virt = {
  name: "api-entry",
  setup(b) {
    b.onResolve({ filter: /^api-entry$/ }, () => ({ path: "api-entry", namespace: "virt" }));
    b.onLoad({ filter: /.*/, namespace: "virt" }, () => ({ contents: `export { ${six.join(", ")} } from "${door}";`, resolveDir: root }));
  },
};

const outfile = resolve(root, "api/plugin.js");
const r = await build({ entryPoints: ["api-entry"], bundle: true, format: "esm", target: "es2020", outfile, plugins: [virt, trimPlugin(API_OPS)], logLevel: "warning", metafile: true });
copyFileSync(resolve(root, "icon.png"), resolve(root, "api/icon.png"));
console.log(`api/plugin.js: ${Object.values(r.metafile.outputs)[0].bytes} bytes`);
