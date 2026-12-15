// "Available in your plugins": asks the person's other plugins (consumes.mine, every plugin of one author) whether they have a title.
// Never throws: no kino.plugins, a refused consent, a missing plugin or a slow one just means fewer (or no) results.
const WAIT_MS = 2500; // the whole lookup (retry included) may delay the title page by at most this
const ARTICLES = new Set(["the", "el", "la", "los", "las"]);

// lowercase, no accents, punctuation as spaces, leading/inner articles dropped
export const norm = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, " ").split(" ").filter((w) => w && !ARTICLES.has(w)).join(" ");

const yearOf = (v) => { const n = parseInt(v, 10); return n > 1800 ? n : 0; };
const isSeries = (k) => k === "series" || k === "tv" || k === "anime";
const kindOk = (want, got) => !want || !got || (want === "series") === isSeries(got);

/** Does a provider's search hit `it` describe this title? (title equal, year within 1, kind compatible) */
export function matches(it, { title, originalTitle, year, kind }) {
  if (!it || typeof it !== "object") return false;
  const t = norm(it.title);
  if (!t || (t !== norm(title) && t !== norm(originalTitle))) return false;
  const a = yearOf(it.year), b = yearOf(year);
  if (a && b && Math.abs(a - b) > 1) return false;
  return kindOk(kind, it.kind);
}

async function search(q, kind) {
  const all = await kino.plugins.callAll("mine", "search", { q, ...(kind ? { type: kind } : {}) });
  return Array.isArray(all) ? all.filter((r) => r && r.ok && Array.isArray(r.value)) : [];
}

const pick = (rows, want) => rows.map((r) => {
  const it = r.value.find((x) => matches(x, want));
  return it && r.repo && it.ref != null ? { repo: String(r.repo), id: String(it.id ?? it.ref), name: String(r.name || r.repo.split("/")[1] || r.repo).slice(0, 40), item: {
    id: String(it.id ?? it.ref), ref: String(it.ref), title: String(it.title).slice(0, 120), kind: isSeries(it.kind) ? "series" : "movie", ...(it.year ? { year: it.year } : {}),
  } } : null;
}).filter(Boolean);

async function run(want, t0) {
  const q = want.originalTitle || want.title;
  let rows = await search(q, want.kind);
  if (Date.now() - t0 < WAIT_MS && !rows.some((r) => r.value.length) && want.originalTitle && want.title && norm(want.title) !== norm(want.originalTitle)) rows = await search(want.title, want.kind);
  return pick(rows, want);
}

/** @returns {Promise<{repo:string,id:string,name:string,item:object}[]>} one entry per plugin that has the title */
export async function findInMyPlugins(want) {
  try {
    if (typeof kino === "undefined" || typeof kino.plugins !== "object" || typeof kino.plugins?.callAll !== "function" || !(want.originalTitle || want.title)) return [];
    const out = await Promise.race([run(want, Date.now()), kino.sleep(WAIT_MS).then(() => [])]);
    return out.slice(0, 32);
  } catch { return []; }
}
