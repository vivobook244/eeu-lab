const siteUrl = "https://eeu-lab.vercel.app";
const localizedPages = [
  { locale: "id", path: "/id/" },
  { locale: "en", path: "/en/" },
] as const;

export function GET(): Response {
  const entries = localizedPages
    .map(({ path }) => {
      const alternates = localizedPages
        .map(
          (alternate) =>
            `    <xhtml:link rel="alternate" hreflang="${alternate.locale}" href="${siteUrl}${alternate.path}" />`,
        )
        .join("\n");
      const xDefault =
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/id/" />`;
      return [
        "  <url>",
        `    <loc>${siteUrl}${path}</loc>`,
        alternates,
        xDefault,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
