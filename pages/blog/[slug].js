import Link from "next/link";
import SeoHead from "../../components/SeoHead";
import BlogCard from "../../components/BlogCard";
import { getViewerTokenFromContext, markdownToHtml, request } from "../../lib/api";

const BlogDetailPage = ({ blog, related }) => {
  if (!blog) {
    return <p>Blog not found.</p>;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription,
    image: blog.featureImage?.url,
    author: {
      "@type": "Person",
      name: blog.author?.name
    },
    datePublished: blog.publishedAt || blog.createdAt,
    mainEntityOfPage: `${process.env.SITE_URL || "http://localhost:3000"}/blog/${blog.slug}`,
    publisher: {
      "@type": "Organization",
      name: "Northstar Blog"
    },
    about: (blog.categories || []).map((category) => category.name),
    keywords: (blog.tags || []).map((tag) => tag.name).join(", "),
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: (blog.faq || []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  };

  return (
    <>
      <SeoHead
        title={blog.metaTitle}
        description={blog.metaDescription}
        canonicalUrl={blog.canonicalUrl || `${process.env.SITE_URL || "http://localhost:3000"}/blog/${blog.slug}`}
        og={blog.openGraph}
        twitter={blog.twitterCard}
        jsonLd={jsonLd}
      />

      <article className="prose-card">
        <p className="eyebrow">{(blog.categories || []).map((cat) => cat.name).join(" / ")}</p>
        <h1>{blog.title}</h1>
        <p>By <Link href={`/author/${blog.author?._id}`}>{blog.author?.name}</Link></p>

        {blog.featureImage?.url && (
          <img src={blog.featureImage.url} alt={blog.featureImage.alt || blog.title} className="feature-image" />
        )}

        {!!blog.toc?.length && (
          <aside className="toc-box">
            <h2>Table of Contents</h2>
            <ol>
              {blog.toc.map((item) => (
                <li key={item.id} className={`toc-l${item.level}`}>
                  <a href={`#${item.id}`}>{item.text}</a>
                </li>
              ))}
            </ol>
          </aside>
        )}

        <section dangerouslySetInnerHTML={{ __html: markdownToHtml(blog.content) }} />

        {!!blog.internalLinks?.length && (
          <section>
            <h2>Related Links</h2>
            <ul>
              {blog.internalLinks.map((link) => (
                <li key={link.url || link.title}><a href={link.url}>{link.title || link.url}</a></li>
              ))}
            </ul>
          </section>
        )}

        {!!blog.externalLinks?.length && (
          <section>
            <h2>References</h2>
            <ul>
              {blog.externalLinks.map((link) => (
                <li key={link.url || link.title}><a href={link.url} target="_blank" rel="noreferrer">{link.title || link.url}</a></li>
              ))}
            </ul>
          </section>
        )}

        {!!blog.faq?.length && (
          <section>
            <h2>FAQ</h2>
            {blog.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>
        )}
      </article>

      {!!related?.length && (
        <section>
          <h2>More in this topic</h2>
          <div className="blog-grid">
            {related.map((entry) => (
              <BlogCard key={entry._id} blog={entry} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export async function getServerSideProps(context) {
  const token = getViewerTokenFromContext(context);
  if (!token) {
    return {
      redirect: {
        destination: "/?login=1",
        permanent: false
      }
    };
  }

  const slug = context.params.slug;
  const data = await request(`/public/blog/${slug}`, { token });

  if (!data) {
    return {
      redirect: {
        destination: "/?login=1",
        permanent: false
      }
    };
  }

  if (!data.blog) {
    return { notFound: true };
  }

  return {
    props: {
      blog: data.blog,
      related: data.related || []
    }
  };
}

export default BlogDetailPage;
