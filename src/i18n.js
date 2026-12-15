export const t = (es, en) => (String(kino.lang || "es").toLowerCase().startsWith("en") ? en : es);
export const pair = (es, en) => ({ text: es, textEn: en });
