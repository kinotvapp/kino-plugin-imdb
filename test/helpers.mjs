import { readFileSync } from "node:fs";
import { createKino } from "../sdk/kino-shim.mjs";


// Installs globalThis.kino from the fixture tape (replay by default, KINO_RECORD=1 records). Import src/ after calling it.
export async function setupKino({ fixture, record = process.env.KINO_RECORD === "1", device = "phone", config = {}, manifestPath = "../kino-plugin.json" }) {
  const manifest = JSON.parse(readFileSync(new URL(manifestPath, import.meta.url), "utf8"));
  const file = new URL(`./fixtures/${fixture}.json`, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
  const { kino, saveTape } = createKino(manifest, { ...(record ? { record: file } : { replay: file }), device, config });
  if (record) process.on("exit", saveTape);
  globalThis.kino = kino;
  return kino;
}
