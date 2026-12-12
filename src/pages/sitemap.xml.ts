import { allPaths, DOMAIN } from "../data/routes";


/** Kontent sezilarli o‘zgarganda yangilang. */
const LASTMOD = "2026-12-13";

export function GET() {
  const urls = allPaths.flatMap((paths) => {
    const alternates = [
      ["uz", paths.uz],
      ["ru", paths.ru],
      ["x-default", paths.uz],
    ]
      .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${DOMAIN}${path}" />`)
      .join("\n");
    return [paths.uz, paths.ru].map(
      (path) => `  <url>\n    <loc>${DOMAIN}${path}</loc>\n${alternates}\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`,
    );
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
}
