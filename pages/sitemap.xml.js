import { request } from "../lib/api";

const Sitemap = () => null;

export async function getServerSideProps({ res }) {
  const siteUrl = process.env.SITE_URL || "http://localhost:3000";
  const data = await request("/public/sitemap");
  const urls = data?.urls || [];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `<url><loc>${siteUrl}${url.path}</loc><lastmod>${new Date(url.lastModified).toISOString()}</lastmod></url>`
  )
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml");
  res.write(xml);
  res.end();

  return { props: {} };
}

export default Sitemap;
