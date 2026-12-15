// Rich, pure node builders shared by the person and title sub-pages (cards, tables, bars). No network, no state.
import { fmtDate, fmtVotes } from "../parse.js";
import { navTap } from "./ui.js";

const AMAZON = "https://m.media-amazon.com/images/M/";
export const str = (v) => (v == null ? "" : String(v));
export const cut = (s, n) => (str(s).length > n ? str(s).slice(0, n - 1) + "…" : str(s));
// A label is a string or an [es, en] pair; returns the es/en fields under `field` ("text" -> text/textEn).
const loc = (field, v) => (Array.isArray(v) ? { [field]: str(v[0]), [field + "En"]: str(v[1] ?? v[0]) } : { [field]: str(v) });
const T = (label, extra) => ({ type: "Text", ...loc("text", label), ...extra });
const lg = (lang) => (lang === "en" ? "en" : "es");

// vm images drop the common prefix (~40 B each); the views put it back.
export const shortImg = (u) => (str(u).startsWith(AMAZON) ? str(u).slice(AMAZON.length) : u);
export const fullImg = (u) => (u && !str(u).startsWith("https://") ? AMAZON + u : u);

/** Splits long prose into Text-sized paragraphs (each <= max chars, cut on blank lines or sentence ends). */
export function paragraphs(s, max = 1500) {
  const out = [];
  for (const p of str(s).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
    let rest = p;
    while (rest.length > max) {
      const at = Math.max(rest.lastIndexOf(". ", max), rest.lastIndexOf(" ", max));
      const i = at > max / 2 ? at + 1 : max;
      out.push(rest.slice(0, i).trim());
      rest = rest.slice(i).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

export const sectionTitle = (label, extra) => T(label, { style: "h3", ...extra });

/** Rows of cells (string or [es, en]); `head` makes the first row the header. The label column is the narrow one. */
export function dataTable(rows, { head, key, flex = [2, 3] } = {}) {
  const row = (cells, i) => ({ type: "TableRow", children: cells.map((c) => ({ type: "TableCell", ...loc("text", c) })), key: `${key || "t"}-r${i}` });
  const all = head ? [head, ...rows] : rows;
  return { type: "DataTable", ...(key ? { key } : {}), ...(head ? { header: true } : {}), zebra: true, wrap: true, columns: flex.map((f) => ({ flex: f })), children: all.map(row) };
}

/** Label/value facts ([{k: [es, en], v}]) as a two-column table; empty values are skipped. */
export const kvRows = (facts, opts) => dataTable((facts || []).filter((f) => f && str(f.v)).map((f) => [f.k, cut(f.v, 300)]), opts);

/** One outlined card with a paragraph (trivia, a person's quote). */
export const factCard = (text, key) => ({ type: "Card", variant: "outlined", key, children: [{ type: "Text", text: cut(text, 1900) }] });

/** A title quote: lines [{c: character, t: text}]. */
export const quoteCard = (lines, key) => ({
  type: "Card", variant: "outlined", key, gap: 8,
  children: (lines || []).slice(0, 6).flatMap((l) => [
    ...(l.c ? [{ type: "Text", text: cut(l.c, 80), style: "label", color: "primary" }] : []),
    { type: "Text", text: cut(l.t, 500) },
  ]),
});

const fmt = (d, lang) => (d ? fmtDate(String(d).slice(0, 10), lg(lang)) : "");

/** Award groups: one section per event, each row a card with Won/Nominated badge, year, category and (tappable) title. */
export function awardGroups(items, { key = "aw" } = {}) {
  const groups = [];
  for (const a of items || []) {
    let g = groups.find((x) => x.ev === a.ev);
    if (!g) groups.push((g = { ev: a.ev, rows: [], wins: 0 }));
    g.rows.push(a);
    if (a.win) g.wins++;
  }
  groups.sort((x, y) => y.wins - x.wins || y.rows.length - x.rows.length);
  return {
    type: "Column", gap: 16, children: groups.map((g, gi) => ({
      type: "Column", gap: 8, key: `${key}-g${gi}`, children: [
        sectionTitle(g.ev || ["Premios", "Awards"], { maxLines: 2 }),
        ...g.rows.map((a, i) => ({
          type: "Card", variant: "outlined", key: `${key}-g${gi}-${i}`, gap: 4, ...(a.tid ? { onTap: navTap("title", { id: a.tid }) } : {}),
          children: [
            { type: "Row", gap: 8, children: [
              a.win ? { type: "Badge", text: "Ganó", textEn: "Won", color: "primary" } : { type: "Badge", text: "Nominada", textEn: "Nominated", color: "muted" },
              ...(a.y ? [{ type: "Text", text: String(a.y), style: "caption" }] : []),
            ] },
            ...(a.cat ? [{ type: "Text", text: cut(a.cat, 120), style: "h5", maxLines: 2 }] : []),
            ...(a.t ? [{ type: "Text", text: cut(a.t, 100), style: "caption", color: "muted", maxLines: 1 }] : []),
          ],
        })),
      ],
    })),
  };
}

/** A user review: r = {by, rating, head, body, date}. */
export const reviewCard = (r, lang, key) => ({
  type: "Card", variant: "outlined", key, gap: 8, children: [
    { type: "Row", gap: 8, children: [
      ...(r.rating != null ? [{ type: "Badge", text: `★ ${r.rating}`, color: "primary" }] : []),
      ...(r.head ? [{ ...T(cut(r.head, 120), { style: "h5", maxLines: 2 }), flex: 1 }] : []),
    ] },
    ...(r.body ? [{ type: "Text", text: cut(r.body, 700), maxLines: 8 }] : []),
    { type: "Text", text: [r.by, fmt(r.date, lang)].filter(Boolean).join(" · "), style: "caption", color: "muted" },
  ],
});

/** A news article: n = {id, t, s, d, img}; tap opens the article route. */
export const newsCard = (n, lang, key) => ({
  type: "Card", variant: "outlined", flush: true, key, onTap: navTap("article", { id: n.id }), children: [
    ...(n.img ? [{ type: "Image", url: fullImg(n.img), aspect: "16:9", fit: "cover", alt: cut(n.t, 80) }] : []),
    { type: "Column", padding: 12, gap: 4, children: [
      { type: "Text", text: cut(n.t, 160), style: "h5", maxLines: 3 },
      { type: "Text", text: [n.s, fmt(n.d, lang)].filter(Boolean).join(" · "), style: "caption", color: "muted", maxLines: 1 },
    ] },
  ],
});

const SEV = { noneVotes: [0.05, "Ninguna", "None", "muted"], mildVotes: [0.33, "Leve", "Mild", "secondary"], moderateVotes: [0.66, "Moderada", "Moderate", "warning"], severeVotes: [1, "Alta", "Severe", "error"] };
export const SEVERITIES = Object.keys(SEV);

/** Parents-guide category: c = {cat, sev (IMDb severity id), st (its text), n (votes), items: [non-spoiler texts]}. */
export function severityRow(c, key) {
  const [level, es, en, color] = SEV[c.sev] || [0, c.st || "—", c.st || "—", "muted"];
  return {
    type: "Column", gap: 8, key, children: [
      { type: "Row", gap: 8, children: [{ ...T(c.cat, { style: "h4" }), flex: 1 }, { type: "Badge", text: SEV[c.sev] ? es : c.st || "—", textEn: SEV[c.sev] ? en : c.st || "—", color }] },
      { type: "LinearProgressIndicator", value: level, ...(c.n ? { labelText: `${c.n} votos`, labelTextEn: `${c.n} votes` } : {}) },
      ...(c.items?.length ? [{
        type: "ExpansionTile", key: key + "-x", items: [{
          key: "d", title: `Detalles (${c.items.length})`, titleEn: `Details (${c.items.length})`,
          children: c.items.map((t) => ({ type: "Text", text: cut(t, 400) })),
        }],
      }] : []),
    ],
  };
}

/** Rating histogram: counts[0] is the number of 10-star votes ... counts[9] the 1-star ones. */
export function ratingBars(counts, { key = "bars" } = {}) {
  const max = Math.max(1, ...counts);
  return {
    type: "Column", gap: 4, key, children: counts.map((n, i) => ({
      type: "LinearProgressIndicator", key: `${key}-${10 - i}`, value: n / max, labelText: `${10 - i} ★ · ${fmtVotes(n)}`,
    })),
  };
}

/** Honest truncation note: "N de total" when a list shows fewer entries than IMDb has (null otherwise). */
export const moreNote = (shown, total) => (total > shown ? { type: "Text", text: `${shown} de ${total}`, textEn: `${shown} of ${total}`, style: "caption", color: "muted" } : null);
