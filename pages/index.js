import SeoHead from "../components/SeoHead";
import BlogCard from "../components/BlogCard";
import Link from "next/link";
import { getViewerTokenFromContext, request } from "../lib/api";

const HomePage = ({ blogs, isLoggedIn, showLoginHint }) => {
  return (
    <>
      <SeoHead
        title="Northstar Blog | Latest Articles"
        description="Read latest SEO-focused and role-managed blog content powered by MERN stack."
      />
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Production-ready blog platform</p>
            <h1>Latest Insights</h1>
            <p>
              Fast pages, clean URLs, and complete SEO metadata rendered server-side for better
              discoverability and user trust.
            </p>
          </div>
          <div className="hero-metrics">
            <article>
              <strong>{blogs.length}</strong>
              <span>Published articles</span>
            </article>
            <article>
              <strong>SSR</strong>
              <span>Server-rendered pages</span>
            </article>
            <article>
              <strong>JSON-LD</strong>
              <span>Structured data ready</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section-head">
        <h2>Recent Articles</h2>
        <p>
          {isLoggedIn
            ? "Technical writing, SEO strategy, and full stack engineering insights."
            : "Viewer login required to see blog content."}
        </p>
      </section>

      {isLoggedIn && (
        <section className="blog-grid">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </section>
      )}

      {!isLoggedIn && (
        <section className="empty-state">
          <h3>Login to view blogs</h3>
          <p>
            If admin has created your <strong>viewer account</strong>, sign in to access articles.
          </p>
          {showLoginHint && (
            <p>
              You were redirected because blog content is available only for logged-in viewer users.
            </p>
          )}
          <Link href="/viewer-login" className="empty-cta">Viewer Login</Link>
        </section>
      )}

      {isLoggedIn && !blogs.length && (
        <section className="empty-state">
          <h3>No published blogs yet</h3>
          <p>
            No posts are published for your viewer account right now. Please check back soon.
          </p>
        </section>
      )}
    </>
  );
};

export async function getServerSideProps(context) {
  const showLoginHint = context.query.login === "1";
  const token = getViewerTokenFromContext(context);
  if (!token) {
    return { props: { blogs: [], isLoggedIn: false, showLoginHint } };
  }

  const data = await request("/public/home", { token });
  if (!data) {
    return { props: { blogs: [], isLoggedIn: false, showLoginHint } };
  }

  return {
    props: {
      blogs: data.blogs || [],
      isLoggedIn: true,
      showLoginHint
    }
  };
}

export default HomePage;
