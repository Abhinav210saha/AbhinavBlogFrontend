import SeoHead from "../../components/SeoHead";
import BlogCard from "../../components/BlogCard";
import { getViewerTokenFromContext, request } from "../../lib/api";

const AuthorPage = ({ author, blogs }) => {
  if (!author) {
    return <p>Author not found.</p>;
  }

  return (
    <>
      <SeoHead title={`${author.name} | Author`} description={`Read articles by ${author.name}.`} />
      <section>
        <p className="eyebrow">Author Profile</p>
        <h1>{author.name}</h1>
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

  const data = await request(`/public/author/${context.params.authorId}`, { token });
  if (!data) {
    return {
      redirect: {
        destination: "/?login=1",
        permanent: false
      }
    };
  }

  return { props: { author: data?.author || null, blogs: data?.blogs || [] } };
}

export default AuthorPage;
