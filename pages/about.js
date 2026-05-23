import SeoHead from "../components/SeoHead";

const AboutPage = () => {
  return (
    <>
      <SeoHead
        title="About Northstar Blog"
        description="About our SEO-first blog platform and editorial workflow."
        canonicalUrl={`${process.env.SITE_URL || "http://localhost:3000"}/about`}
      />
      <article className="prose-card">
        <h1>About Us</h1>
        <p>
          Northstar Blog is built to demonstrate production-grade blog publishing with authentication,
          role-based access, and technical SEO best practices.
        </p>
      </article>
    </>
  );
};

export default AboutPage;
