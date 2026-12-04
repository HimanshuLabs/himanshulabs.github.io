// Lets every crawler in and points it to the sitemap.
import { site } from "../data/site.js";

export function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", site.url).href}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
