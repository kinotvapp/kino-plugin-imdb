// Builds api/plugin.js: only what src/api.js exports, with the data tables trimmed to API_OPS.
import { build } from "esbuild";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { API_OPS, trimPlugin } from "./trim-ops.mjs";

const root = resolve(import.meta.dirname, "..");
const outfile = resolve(root, "api/plugin.js");
const r = await build({ entryPoints: [resolve(root, "src/api.js")], bundle: true, format: "esm", target: "es2020", outfile, plugins: [trimPlugin(API_OPS)], logLevel: "warning", metafile: true });
copyFileSync(resolve(root, "icon.png"), resolve(root, "api/icon.png"));
console.log(`api/plugin.js: ${Object.values(r.metafile.outputs)[0].bytes} bytes`);
