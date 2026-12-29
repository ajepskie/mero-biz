import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/components/site";

const siteOrigin = "https://merobiz.online";
const staticPaths = ["/", "/features", "/pricing", "/blog", "/faq", "/about", "/contact", "/privacy"];

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
      "'": "&apos;",
    };
    return entities[character];
  });
}

function formatLastMod(date: string) {
  const timestamp = Date.parse(date);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : null;
}

export function createSitemap() {
  const staticEntries = staticPaths.map((path) =>
    path === "/" ? "/" : `${path}/`,
  );

  const entries = [
    ...staticEntries.map(
      (path) =>
        `  <url>\n    <loc>${escapeXml(`${siteOrigin}${path}`)}</loc>\n    <changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq>\n    <priority>${path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`,
    ),
    ...posts.map(
      ({ slug, date, dateModified }) => {
        const lastMod = formatLastMod(dateModified ?? date);
        return `  <url>\n    <loc>${escapeXml(`${siteOrigin}/blog/${encodeURIComponent(slug)}/`)}</loc>${lastMod ? `\n    <lastmod>${lastMod}</lastmod>` : ""}\n  </url>`;
      },
    ),
  ]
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
