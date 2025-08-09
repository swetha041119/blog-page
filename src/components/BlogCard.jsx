import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog.id}`} className="blog-card-link">
      <div className="blog-card">
        <img src={blog.image} alt={blog.title} />
        <h3>{blog.title}</h3>
        <p>{blog.description}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
