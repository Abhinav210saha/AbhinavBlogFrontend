import Link from "next/link";

const BlogCard = ({ blog }) => {
  const categoryText = (blog.categories || []).map((cat) => cat.name).join(" / ") || "General";
  const publishDate = new Date(blog.publishedAt || blog.createdAt).toISOString().slice(0, 10);

  return (
    <article className="blog-card">
      <div className="card-top">
        <p className="eyebrow">{categoryText}</p>
        <span className="read-tag">Read Article</span>
      </div>
      <div>
        <h3>
          <Link href={`/blog/${blog.slug}`} className="card-link">{blog.title}</Link>
        </h3>
        <p>{blog.metaDescription}</p>
      </div>
      <div className="card-meta">
        <span>{blog.author?.name}</span>
        <span>{publishDate}</span>
      </div>
    </article>
  );
};

export default BlogCard;
