// Full cast and crew of a title, one page at a time (IMDb cursor).
import { op } from "./net.js";
import { imageUrl } from "./parse.js";

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));

// null when IMDb does not know the title.
export async function fullCastPage(tt, after, { first = 50, timeoutMs } = {}) {
  const d = await op("FullCastAndCrewQuery", { id: tt, limit: first, ...(after ? { after } : {}) }, { timeoutMs });
  const c = d?.title?.credits;
  if (!c) return null;
  const people = (c.edges || []).map((e) => {
    const n = e && e.node;
    const id = n?.name?.id, name = n?.name?.nameText?.text, job = n?.category?.text;
    if (!id || !name || !job) return null;
    return clean({ id, name, image: imageUrl(n.name.primaryImage?.url, 200), job, character: n.characters?.[0]?.name, episodes: n.episodeCredits?.total });
  }).filter(Boolean);
  const next = c.pageInfo?.hasNextPage && c.pageInfo.endCursor;
  return { people, ...(next ? { next } : {}) };
}
