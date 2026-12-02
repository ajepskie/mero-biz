import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/components/site";

const siteOrigin = "https://merobiz.online";
const staticPaths = ["/", "/features", "/pricing", "/blog", "/faq", "/about", "/contact"];

function createSitemap() {
  const urls = [
    "/",
    ...staticPaths
      .filter((path) => path !== "/")
      .map((path) => `${path}/`),
    ...posts.map(({ slug }) => `/blog/${encodeURIComponent(slug)}/`),
  ];
  const entries = urls
    .map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(createSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
