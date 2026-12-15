// Own screen routes: image gallery, video list and the embedded trailer player.
import { op, gql, cached, EXAMPLES } from "./../net.js";
import { imageUrl, fmtRuntime, edges } from "./../parse.js";
import { trailerRef } from "./../video.js";
import { navTap, tap, button, empty, textBlock } from "./ui.js";

export const tabs = [];
const PAGE = 24; // PageView holds at most 24 pages
const isName = (p) => p.kind === "name";
const SORT = { by: "DATE", order: "DESC" };
const TTL = 30 * 60 * 1000;
// Whose gallery/videos this is: a tiny query, failure is not fatal.
const ownerName = (p) => cached("imdb:media:name:" + p.id, TTL, async () => {
  const d = isName(p)
    ? (await gql("query($id: ID!) { name(id: $id) { nameText { text } } }", { id: p.id })).name?.nameText
    : (await gql("query($id: ID!) { title(id: $id) { titleText { text } } }", { id: p.id })).title?.titleText;
  return d?.text || "";
}).catch(() => "");
const heading = (n) => (n ? [{ type: "Text", text: n, style: "h3" }] : []);

const pageImages = (p, after) => cached(`imdb:media:img:${p.kind}:${p.id}:${after || ""}`, TTL, async () => {
  const d = isName(p)
    ? (await op("NameImagesQuery", { id: p.id, limit: PAGE, ...(after ? { after } : {}) })).name
    : (await op("TitleImagesQuery", { ...EXAMPLES.TitleImagesQuery, tConst: p.id, limit: PAGE, ...(after ? { after } : {}) })).title;
  const c = d?.images;
  return {
    images: edges(c).filter((n) => n.url).map((n) => ({ u: imageUrl(n.url, 800), c: n.caption?.plainText || "" })),
    after: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null,
  };
});

const galleryRoute = {
  load: async (p) => ({ ...(await pageImages(p)), name: await ownerName(p) }),
  // Next batch replaces the current one (PageView is capped at 24 pages).
  more: async (vm, p) => (vm.after ? { ...vm, ...(await pageImages(p, vm.after)), n: (vm.n || 0) + 1 } : vm),
  view: (vm, ctx) => {
    if (!vm.images.length) return empty(["Sin imágenes", "No images"]);
    const initialPage = Math.min(Math.max(Number(ctx.route?.params?.index) || 0, 0), vm.images.length - 1);
    const pages = vm.images.map((im, i) => ({
      type: "Column", key: "g" + i, gap: 8, children: [
        { type: "Image", url: im.u, aspect: "16:9", fit: "contain" },
        ...(im.c ? [{ type: "Text", text: im.c, style: "caption", maxLines: 3 }] : []),
      ],
    }));
    return {
      type: "Column", gap: 12, children: [
        ...heading(vm.name),
        { type: "PageView", key: "gallery", ...(vm.n ? {} : { initialPage }), children: pages },
        ...(vm.after ? [button(["Más imágenes", "More images"], tap("more", { route: "gallery", params: ctx.route?.params }))] : []),
      ],
    };
  },
};

const mapVideo = (n) => ({
  id: n.id,
  t: n.name?.value || n.primaryTitle?.titleText?.text || "",
  s: [n.primaryTitle?.ignoreUseGetUserPreferredTitleTxt?.text || n.primaryTitle?.titleText?.text, fmtRuntime(n.runtime?.value)].filter(Boolean).join(" · "),
  th: n.thumbnail?.url ? imageUrl(n.thumbnail.url, 240) : "",
});

const videosRoute = {
  load: async (p) => ({
    name: await ownerName(p),
    items: await cached(`imdb:media:vid:${p.kind}:${p.id}`, TTL, async () => {
      const d = isName(p)
        ? (await op("NameVideosQuery", { id: p.id, first: PAGE, sort: SORT })).name?.videos
        : (await op("TitleVideosQuery", { id: p.id, first: PAGE, sort: SORT })).title?.videoStrip;
      return edges(d).map(mapVideo).filter((v) => v.id);
    }),
  }),
  view: (vm) => {
    if (!vm.items.length) return empty(["Sin videos", "No videos"]);
    return {
      type: "Column", children: [...heading(vm.name), ...vm.items.map((v) => ({
        type: "ListTile", key: v.id, title: v.t, ...(v.s ? { subtitle: v.s } : {}),
        ...(v.th ? { leading: { type: "Image", url: v.th, w: 96, h: 64, fit: "cover" } } : {}),
        onTap: navTap("trailer", { videoId: v.id }),
      }))],
    };
  },
};

const trailerRoute = {
  load: ({ videoId }) => {
    if (!/^vi\d+$/.test(String(videoId))) throw kino.error("not_found", "invalid video id", { userMessage: "Video no disponible." });
    return cached("imdb:media:trailer:" + videoId, TTL, async () => {
      const { video } = await op("VideoPlaybackQuery", { ...EXAMPLES.VideoPlaybackQuery, id: videoId, includeCaptions: false });
      const t = video?.primaryTitle;
      return {
        videoId, t: video?.name?.value || "", d: fmtRuntime(video?.runtime?.value),
        titleId: t?.id || "", titleName: t?.ignoreUseGetUserPreferredTitleTxt?.text || "",
      };
    });
  },
  view: (vm) => ({
    type: "Column", gap: 12, children: [
      { type: "video", key: "trailer", source: { ref: trailerRef(vm.videoId) }, aspect: "16:9" },
      ...(vm.t ? [textBlock(null, vm.t)] : []),
      ...(vm.d ? [{ type: "Text", text: vm.d, style: "caption" }] : []),
      ...(vm.titleId ? [button(vm.titleName || ["Ver ficha", "View title"], navTap("title", { id: vm.titleId }))] : []),
    ],
  }),
};

export const routes = { gallery: galleryRoute, videos: videosRoute, trailer: trailerRoute };
export const events = {};
