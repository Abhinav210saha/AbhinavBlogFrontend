import SeoHead from "../../components/SeoHead";
import BlogCard from "../../components/BlogCard";
import { getViewerTokenFromContext, request } from "../../lib/api";

const CategoryPage = ({ category, blogs }) => {
  if (!category) {
    return <p>Category not found.</p>;
  }

  return (
    <>
      <SeoHead
        title={`${category.name} Articles`}
        description={`Browse blog posts in ${category.name} category.`}
      />
      <section>
        <p className="eyebrow">Category Archive</p>
        <h1>{category.name}</h1>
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

  const data = await request(`/public/category/${context.params.slug}`, { token });
  if (!data) {
    return {
      redirect: {
        destination: "/?login=1",
        permanent: false
      }
    };
  }

  if (!data?.category) {
    return { notFound: true };
  }
  return { props: { category: data.category, blogs: data.blogs || [] } };
}

export default CategoryPage;
