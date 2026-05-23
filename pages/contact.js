import SeoHead from "../components/SeoHead";

const ContactPage = () => {
  return (
    <>
      <SeoHead
        title="Contact Northstar Blog"
        description="Get in touch with our editorial and engineering team."
        canonicalUrl={`${process.env.SITE_URL || "http://localhost:3000"}/contact`}
      />
      <article className="prose-card">
        <h1>Contact</h1>
        <p>Email: hello@northstarblog.dev</p>
        <p>We welcome feedback, partnerships, and content ideas.</p>
      </article>
    </>
  );
};

export default ContactPage;
