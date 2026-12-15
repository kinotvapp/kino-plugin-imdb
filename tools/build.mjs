// Builds plugin.js (full UI) with the data tables trimmed to the ops the code calls.
import { build } from "esbuild";
import { resolve } from "node:path";
import { usedOps, trimPlugin } from "./trim-ops.mjs";

const root = resolve(import.meta.dirname, "..");
const r = await build({ entryPoints: [resolve(root, "src/plugin.js")], bundle: true, format: "esm", target: "es2020", outfile: resolve(root, "plugin.js"), plugins: [trimPlugin(usedOps())], logLevel: "warning", metafile: true });
console.log(`plugin.js: ${Object.values(r.metafile.outputs)[0].bytes} bytes`);
