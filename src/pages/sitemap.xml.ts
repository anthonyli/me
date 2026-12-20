import type { APIRoute } from "astro";
import { allNotes, notePath } from "../lib/notes";

export const GET: APIRoute = async ({ site }) => {
  const notes = await allNotes();
  const paths = [
    "/", "/notes/", "/tools/cover/", "/book/", "/kids/", "/privacy/",
    ...notes.filter(note => note.data.kind !== "引文汇编").map(note => notePath(note) + "/"),
  ];
  const urls = paths.map(path => `<url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
