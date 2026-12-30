export { home, browse, categories, widget, episodes } from "./catalog.js";
export { meta } from "./meta.js";
export { resolve } from "./video.js";
export { screen, screenEvent } from "./screen/index.js";
export { trailer } from "./trailer.js"; // last: it reaches screen/media.js through the door, and the screen's modules load in their own order
