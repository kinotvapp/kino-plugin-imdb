// Noticias tab (paged by category) + article route.
import { op } from "../net.js";
import { imageUrl, fmtDate } from "../parse.js";
import { saveVm, tabKey, appendUnique } from "./state.js";
import { tap, navTap, button, chipsBar, entryList, empty } from "./ui.js";

const PAGE = 20;
const MAX_ITEMS = 100; // keeps the tab vm small (state cap)
const MAX_TEXT = 12000;
const CATS = [["TOP", "Destacadas", "Top"], ["MOVIE", "Cine", "Movies"], ["TV", "TV", "TV"], ["CELEBRITY", "Celebridades", "Celebrities"], ["INDIE", "Indie", "Indie"]]
  .map(([id, es, en]) => ({ id, label: [es, en] }));

const s = (v) => (v == null ? "" : String(v));
const https = (u) => (/^https:\/\//.test(s(u)) ? s(u) : "");

function newsItem(n) {
  const title = n?.articleTitle?.plainText;
  if (!n?.id || !title) return null;
  return {
    id: n.id, title: title.slice(0, 200), source: s(n.source?.homepage?.label).slice(0, 60), date: s(n.date).slice(0, 10),
  };
}

async function fetchPage(cat, after) {
  const d = await op("NewsByCategoryQuery", { category: cat, first: PAGE, after: after || null });
  const conn = d?.news;
  const items = (conn?.edges || []).map((e) => newsItem(e?.node)).filter(Boolean);
  const pi = conn?.pageInfo || {};
  return { items, after: pi.hasNextPage ? s(pi.endCursor) : "" };
}

const load = async (cat) => {
  const p = await fetchPage(cat);
  return { cat, items: p.items, after: p.after, done: !p.after };
};

function view(vm, ctx) {
  const lang = ctx?.lang;
  const entries = vm.items.map((it) => ({
    title: it.title, subtitle: [it.source, fmtDate(it.date, lang)].filter(Boolean).join(" · "), onTap: navTap("article", { id: it.id }),
  }));
  return {
    type: "Column", gap: 12, children: [
      chipsBar(CATS, vm.cat, "newsCategory"),
      entries.length ? entryList(entries) : empty(["Sin noticias", "No news"]),
      ...(vm.done ? [] : [button(["Ver más", "More"], tap("more", { tab: "news" }))]),
    ],
  };
}

export const tabs = [{
  id: "news", label: ["Noticias", "News"], order: 4, icon: "list",
  load: () => load("TOP"),
  view,
  more: async (vm) => {
    if (vm.done) return vm;
    const p = await fetchPage(vm.cat, vm.after);
    const { items, capped } = appendUnique(vm.items, p.items, MAX_ITEMS);
    return { ...vm, items, after: capped ? "" : p.after, done: !p.after || capped };
  },
}];

// Splits text into blocks of <= 2000 characters (a Text node cap), preferring paragraph breaks.
function blocks(text) {
  const out = [];
  let cur = "";
  for (const para of s(text).slice(0, MAX_TEXT).split(/\n+/)) {
    for (let p = para; p; p = p.slice(2000)) {
      const piece = p.slice(0, 2000);
      if (cur && cur.length + piece.length + 2 > 2000) { out.push(cur); cur = ""; }
      cur = cur ? cur + "\n\n" + piece : piece;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export const routes = {
  article: {
    load: async (params) => {
      const d = await op("NewsArticleQuery", { niconst: s(params.id) });
      const n = d?.newsArticle;
      const item = newsItem(n);
      if (!item) throw kino.error("not_found", "article " + params.id, { userMessage: "No se encontró la noticia." });
      const img = n.image?.url && imageUrl(n.image.url, 720);
      return {
        ...item, image: https(img), blocks: blocks(n.text?.plainText),
        href: https(n.externalUrl) || https(n.source?.homepage?.url),
      };
    },
    view: (vm, ctx) => ({
      type: "Column", gap: 12, children: [
        ...(vm.image ? [{ type: "Image", url: vm.image, fit: "cover", h: 200 }] : []),
        { type: "Text", text: vm.title, style: "h2" },
        { type: "Text", text: [vm.source, fmtDate(vm.date, ctx?.lang)].filter(Boolean).join(" · "), style: "caption" },
        ...vm.blocks.map((b) => ({ type: "Text", text: b })),
        ...(vm.href ? [button(["Ver noticia", "Read the story"], { go: { url: { href: vm.href, title: vm.title.slice(0, 60) } } }, { primary: true })] : []),
      ],
    }),
  },
};

export const events = {
  newsCategory: async (ev) => {
    const cat = CATS.some((c) => c.id === (ev.arg ?? ev.value)) ? ev.arg ?? ev.value : "TOP";
    return { state: saveVm(ev.state, tabKey("news"), await load(cat)) };
  },
};
