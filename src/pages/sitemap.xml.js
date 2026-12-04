// Sitemap for search engines, built from the same data as the pages.
import { site } from "../data/site.js";
import { projects } from "../data/projects.js";

export function GET() {
  const paths = [
    "/",
    ...projects.map((p) => `/platform/${p.slug}/`),
    "/certifications/",
    "/resume/",
  ];
  const urls = paths
    .map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
