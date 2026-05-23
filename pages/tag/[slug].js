import SeoHead from "../../components/SeoHead";
import BlogCard from "../../components/BlogCard";
import { getViewerTokenFromContext, request } from "../../lib/api";

const TagPage = ({ tag, blogs }) => {
  if (!tag) {
    return <p>Tag not found.</p>;
  }

  return (
    <>
      <SeoHead title={`${tag.name} Posts`} description={`Browse posts tagged with ${tag.name}.`} />
      <section>
        <p className="eyebrow">Tag Archive</p>
        <h1>{tag.name}</h1>
        <p>{blogs.length} published posts</p>
        <div className="blog-grid">
          {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
        </div>
      </section>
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

  const data = await request(`/public/tag/${context.params.slug}`, { token });
  if (!data) {
    return {
      redirect: {
        destination: "/?login=1",
        permanent: false
      }
    };
  }

  if (!data?.tag) {
    return { notFound: true };
  }
  return { props: { tag: data.tag, blogs: data.blogs || [] } };
}

export default TagPage;
