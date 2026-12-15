import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { usedOps } from "../tools/trim-ops.mjs";

const src = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name === "data" ? [] : src(join(d, e.name))) : e.name.endsWith(".js") ? [join(d, e.name)] : []);

test("usedOps lista los op() literales de src", () => {
  const u = usedOps();
  assert.ok(u.includes("TitleWatchOptionsByCategoryQuery") && u.includes("FullCastAndCrewQuery"));
});

test("todo op( de src recibe un texto literal", () => {
  for (const f of src("src")) for (const line of readFileSync(f, "utf8").split("\n")) {
    if (/\bfunction\s+op\(/.test(line)) continue;
    if (/\bop\(/.test(line)) assert.match(line, /\bop\(\s*"\w+"/, f + ": " + line);
  }
});

test("plugin.js trae exactamente las consultas usadas y pesa < 300 000", () => {
  const code = readFileSync("plugin.js", "utf8");
  const have = new Set(code.match(/\b[A-Z]\w+Query\b/g));
  assert.deepEqual([...have].sort(), usedOps());
  assert.ok(statSync("plugin.js").size < 300000);
});
