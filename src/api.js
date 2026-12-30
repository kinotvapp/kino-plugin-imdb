// What API KIMDb exports: the door for other plugins and, for Kino, what KIMDb knows of any plugin's title.
export {
  proto_imdb_search, proto_imdb_title, proto_imdb_cast, proto_imdb_trailer, proto_imdb_images,
  proto_imdb_person, proto_imdb_watch, proto_imdb_fullCast, proto_imdb_fromTmdb,
} from "./door.js";
export { meta, metaMany } from "./meta.js";
export { trailer } from "./trailer.js";
