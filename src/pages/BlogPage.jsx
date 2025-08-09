// src/pages/BlogPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import blogData from '../data/blogData';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBlogs = blogData.filter(blog =>
    blog.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1200px', margin: 'auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Our Latest Blogs</h1>

      <input
  type="text"
  placeholder="Search blogs..."
  value={searchTerm}
  onChange={e => setSearchTerm(e.target.value)}
  style={{
    width: '60%',
    padding: '10px',
    marginBottom: '30px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    display: 'block',
    marginLeft: 'auto',
    marginRight: 'auto',
  }}
/>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map(blog => (
            <div
              key={blog.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: '#fff',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              }}
            >
              <img
                src={blog.image || 'https://via.placeholder.com/300x200?text=No+Image'}
                alt={blog.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '15px' }}>
                <Link
                  to={`/blog/${blog.id}`}
                  style={{ textDecoration: 'none', color: '#0077cc', fontWeight: 'bold', fontSize: '18px' }}
                >
                  {blog.title || 'Untitled Blog'}
                </Link>
                <p style={{ marginTop: '10px', fontSize: '14px', color: '#444' }}>
                  {blog.description || 'No description available.'}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p>No blogs found.</p>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
