import { op, EXAMPLES } from "./net.js";

const HLS = "application/x-mpegURL";
const isHls = (p) => /m3u8|mpegurl/i.test(p.videoMimeType || p.mimeType || p.url || "");
const isMp4 = (p) => /mp4/i.test(p.videoMimeType || p.mimeType || "");
const height = (p) => Number((/(\d+)p/.exec(p.videoDefinition || "") || [])[1]) || 0;

export const trailerRef = (videoId) => "video:" + videoId;

// Highest MP4 <= 1080p, else the HLS. IMDb sends videoMimeType "MP4"/"M3U8"; mimeType with real MIME is accepted too.
export function pickStream(playbackUrls) {
  const mp4s = (playbackUrls || []).filter((p) => isMp4(p) && height(p) <= 1080).sort((a, b) => height(b) - height(a));
  if (mp4s[0]) return { url: mp4s[0].url, mime: "video/mp4" };
  const h = (playbackUrls || []).find(isHls);
  return h ? { url: h.url, mime: HLS } : undefined;
}

// Every size for Kino to pick per device: MP4s with a known height (largest first), then the HLS; max 8.
export function allSources(playbackUrls) {
  const list = playbackUrls || [];
  const mp4s = list.filter((p) => isMp4(p) && height(p) > 0).sort((a, b) => height(b) - height(a)).map((p) => ({ url: p.url, mime: "video/mp4", height: height(p) }));
  const h = list.find(isHls);
  return (h ? [...mp4s, { url: h.url, mime: HLS }] : mp4s).slice(0, 8);
}

export function expiresIn(url, nowMs = Date.now()) {
  const m = /[?&]Expires=(\d+)/.exec(url || "");
  return m ? Math.floor(Number(m[1]) - nowMs / 1000 - 60) : undefined;
}

const notFound = () =>
  kino.error("not_found", "ref is not a video", { userMessage: "IMDb no tiene la película: solo información y tráileres." });

export async function resolve(ref, opts) {
  const m = /^video:(vi\d+)$/.exec(String(ref));
  if (!m) throw notFound();
  const { video } = await op("VideoPlaybackQuery", { ...EXAMPLES.VideoPlaybackQuery, id: m[1], includeCaptions: true }, opts?.timeoutMs ? { timeoutMs: opts.timeoutMs } : undefined); // Kino may pass a ctx here: take only the timeout
  const picked = video && pickStream(video.playbackURLs);
  if (!picked) throw notFound();
  const out = { ...picked, sources: allSources(video.playbackURLs) };
  const exp = expiresIn(picked.url);
  if (exp > 0) out.expiresInSeconds = exp;
  if (video.runtime?.value > 0) out.durationMs = video.runtime.value * 1000; // runtime is in seconds
  const subtitles = (video.timedTextTracks || [])
    .map((t) => ({ lang: t.language, url: t.url, format: /\.vtt(\?|$)/i.test(t.url) ? "vtt" : /\.srt(\?|$)/i.test(t.url) ? "srt" : undefined }))
    .filter((s) => s.lang && s.url && s.format);
  if (subtitles.length) out.subtitles = subtitles;
  return out;
}
