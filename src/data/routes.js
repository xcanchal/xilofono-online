import { songsInOrder } from "./songs.js";

export const staticRoutes = [
  "/",
  "/canciones-para-xilofono/",
  "/canciones-faciles-para-xilofono/",
  "/xilofono-virtual-para-ninos/",
  "/xilofono-online-con-notas/"
];

export const affiliateRoutes = [
  "/mejores-xilofonos-para-ninos/",
  "/aviso-afiliados/"
];

export function songRoutes() {
  return songsInOrder().map((song) => `/${song.slug}/`);
}

export function standardRoutes() {
  return [...staticRoutes, ...songRoutes()];
}
