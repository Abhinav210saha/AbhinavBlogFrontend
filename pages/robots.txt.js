const Robots = () => null;

export async function getServerSideProps({ res }) {
  const siteUrl = process.env.SITE_URL || "http://localhost:3000";
  const body = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml`;

  res.setHeader("Content-Type", "text/plain");
  res.write(body);
  res.end();

  return { props: {} };
}

export default Robots;
