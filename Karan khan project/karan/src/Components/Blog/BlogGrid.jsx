import BlogCard from "./BlogCard";

export default function BlogGrid({ posts }) {
  return (
    <>
      <div className="bg-grid">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post}/>
        ))}
      </div>

      <style>{`
        .bg-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        @media (max-width: 960px) {
          .bg-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .bg-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
