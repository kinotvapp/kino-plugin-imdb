// Copies the Python client's catalogs into src/data/*.js. Usage: node tools/sync-data.mjs [dir]
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] || "C:/Users/User/Downloads/imdb_client";
for (const [src, dst] of [["imdb_operations.json", "operations.js"], ["imdb_examples.json", "examples.js"]]) {
  const data = JSON.parse(readFileSync(join(dir, src), "utf8"));
  writeFileSync(new URL(`../src/data/${dst}`, import.meta.url), `export default ${JSON.stringify(data)};\n`);
  console.log(`${dst}: ${Object.keys(data).length} entries`);
}
