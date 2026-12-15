// Where to watch a title: compact WatchOption list, cached 6 h per country (the raw answer is ~3 KB+).
import { op, cached } from "./net.js";
import { imageUrl } from "./parse.js";

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));

export async function watchOptions(tt, { country, timeoutMs } = {}) {
  return cached(`imdb.watch.${tt}`, 6 * 3600 * 1000, async () => {
    const d = await op("TitleWatchOptionsByCategoryQuery", { tconst: tt, platformLinkFormatId: "ANDROID", platformId: "ANDROID" }, { timeoutMs, country });
    const lists = d?.title?.watchOptionsByCategory?.categorizedWatchOptionsList || [];
    return lists.flatMap((l) => (l.watchOptions || []).map((w) => {
      const provider = w.provider?.name?.value;
      const category = l.categoryName?.value;
      if (!provider || !category) return null;
      return clean({ provider, category, url: w.link, logo: imageUrl(w.provider.logos?.icon?.url, 96), price: w.shortDescription?.value });
    }).filter(Boolean));
  }, country);
}
