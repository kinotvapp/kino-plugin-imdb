// src/catalog.js
var home = async () => [];
var browse = async () => ({ items: [] });
var categories = async () => [];
var widget = async () => null;
var episodes = async () => ({ episodes: [] });

// src/meta.js
var meta = async () => null;

// src/video.js
var resolve = async () => {
  throw kino.error("not_found");
};

// src/screen/index.js
var screen = async () => ({ type: "emptyState", title: "IMDb" });
var screenEvent = async () => null;
export {
  browse,
  categories,
  episodes,
  home,
  meta,
  resolve,
  screen,
  screenEvent,
  widget
};
