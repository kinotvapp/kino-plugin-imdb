import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import * as B from "../src/screen/blocks.js";

const ok = (n) => { const r = checkScreenTree(n, "es", undefined, { apiVersion: 39 }); assert.deepEqual(r.dropped, [], JSON.stringify(r.dropped)); assert.ok(r.tree); return n; };
const walk = (n, f) => { if (n && typeof n === "object") { f(n); Object.values(n).forEach((v) => walk(v, f)); } };
const all = (n, type) => { const o = []; walk(n, (x) => x.type === type && o.push(x)); return o; };

test("paragraphs: keeps blank-line paragraphs and splits long ones under the limit", () => {
  assert.deepEqual(B.paragraphs("a\n\nb"), ["a", "b"]);
  const long = ("Frase de prueba. ").repeat(300);
  const ps = B.paragraphs(long, 1500);
  assert.ok(ps.length >= 3 && ps.every((p) => p.length <= 1500));
  assert.equal(ps.join(" ").replace(/\s+/g, " "), long.trim());
});

test("shortImg/fullImg round trip", () => {
  const u = "https://m.media-amazon.com/images/M/abc.jpg";
  assert.equal(B.shortImg(u), "abc.jpg");
  assert.equal(B.fullImg("abc.jpg"), u);
  assert.equal(B.fullImg(u), u);
});

test("dataTable / kvRows: header, es/en cells, empty values skipped", () => {
  const t = ok(B.kvRows([{ k: ["Estatura", "Height"], v: "1,86 m" }, { k: ["Vacío", "Empty"], v: "" }], { key: "k" }));
  assert.equal(t.type, "DataTable");
  assert.equal(t.children.length, 1);
  assert.equal(t.children[0].children[0].textEn, "Height");
  const h = ok(B.dataTable([["a", "b"]], { head: [["Col", "Col en"], "x"], key: "h" }));
  assert.equal(h.header, true);
  assert.equal(h.children.length, 2);
});

test("factCard and quoteCard", () => {
  assert.equal(ok(B.factCard("x".repeat(3000), "f")).children[0].text.length, 1900);
  const q = ok(B.quoteCard([{ c: "Neo", t: "Hola" }, { t: "sin personaje" }], "q"));
  assert.equal(all(q, "Text").length, 3);
});

test("awardGroups: a section per event, Ganó/Nominada badges, tappable title", () => {
  const items = [
    { ev: "Oscar", y: 2000, cat: "Mejor sonido", win: true, tid: "tt1", t: "Matrix" },
    { ev: "Oscar", y: 2000, cat: "Mejor montaje", win: false },
    { ev: "Globo", y: 1999, cat: "Mejor película", win: false },
  ];
  const n = ok(B.awardGroups(items, { key: "z" }));
  assert.equal(n.children.length, 2);
  assert.equal(n.children[0].children[0].text, "Oscar", "event with wins first");
  const badges = all(n, "Badge").map((b) => b.text);
  assert.deepEqual(badges.sort(), ["Ganó", "Nominada", "Nominada"]);
  const tap = all(n, "Card").filter((c) => c.onTap);
  assert.equal(tap.length, 1);
  assert.equal(JSON.parse(tap[0].onTap.arg).route, "title");
  const k = []; walk(n, (x) => typeof x.key === "string" && k.push(x.key));
  assert.equal(new Set(k).size, k.length);
});

test("reviewCard: rating badge, head, clipped body, author and date by language", () => {
  const r = { by: "ana", rating: 9, head: "Genial", body: "x".repeat(900), date: "2020-03-05" };
  const es = ok(B.reviewCard(r, "es", "r"));
  assert.equal(all(es, "Badge")[0].text, "★ 9");
  assert.match(JSON.stringify(es), /5 mar 2020/);
  assert.match(JSON.stringify(B.reviewCard(r, "en", "r")), /Mar 5, 2020/);
  assert.ok(all(es, "Text").every((t) => t.text.length <= 2000));
});

test("newsCard: image, title, source and date; taps to the article", () => {
  const n = ok(B.newsCard({ id: "ni1", t: "Titular", s: "Fuente", d: "2026-12-14", img: "abc.jpg" }, "es", "n"));
  assert.equal(all(n, "Image")[0].url, "https://m.media-amazon.com/images/M/abc.jpg");
  assert.equal(JSON.parse(n.onTap.arg).route, "article");
  assert.equal(all(B.newsCard({ id: "ni1", t: "T" }, "es", "n"), "Image").length, 0);
});

test("severityRow: coloured badge by level, bar, expandable details", () => {
  const colors = ["noneVotes", "mildVotes", "moderateVotes", "severeVotes"].map((sev) => all(ok(B.severityRow({ cat: "Violencia", sev, st: "x", n: 10, items: ["a"] }, "s")), "Badge")[0].color);
  assert.equal(new Set(colors).size, 4);
  const n = B.severityRow({ cat: "Lenguaje", sev: "mildVotes", st: "Leve", n: 5, items: [] }, "s");
  assert.equal(all(n, "ExpansionTile").length, 0);
  assert.equal(all(n, "LinearProgressIndicator")[0].value, 0.33);
  assert.equal(B.SEVERITIES.length, 4);
});

test("ratingBars: ten bars 10 to 1, relative to the largest", () => {
  const n = ok(B.ratingBars([100, 50, 0, 0, 0, 0, 0, 0, 0, 25], { key: "b" }));
  const bars = all(n, "LinearProgressIndicator");
  assert.equal(bars.length, 10);
  assert.deepEqual([bars[0].value, bars[1].value, bars[9].value], [1, 0.5, 0.25]);
  assert.match(bars[0].labelText, /^10 ★/);
  assert.match(bars[9].labelText, /^1 ★/);
});

test("moreNote: only when the list is cut", () => {
  assert.equal(B.moreNote(5, 5), null);
  assert.equal(ok(B.moreNote(5, 40)).text, "5 de 40");
  assert.equal(B.moreNote(5, 40).textEn, "5 of 40");
});
