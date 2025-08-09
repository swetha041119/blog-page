import React from 'react';
import { useParams } from 'react-router-dom';
import blogPosts from '../data/blogData';

const BlogDetailPage = () => {
  const { id } = useParams();
  const blog = blogPosts.find((b) => b.id === parseInt(id));

  if (!blog) {
    return <h2>Blog not found</h2>;
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>{blog.title}</h1>
      <img
        src={blog.image}
        alt={blog.title}
        style={{ width: '100%', maxWidth: '800px', height: 'auto', borderRadius: '8px' }}
      />
      <p style={{ marginTop: '20px', fontSize: '18px', whiteSpace: 'pre-line' }}>
        {blog.content}
      </p>
    </div>
  );
};

export default BlogDetailPage;
