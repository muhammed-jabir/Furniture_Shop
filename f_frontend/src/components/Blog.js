import React from 'react';

function Blog() {
  const blogPosts = [
    {
      id: 1,
      image: '/images/post-1.jpg',
      title: 'First Time Home Owner Ideas',
      excerpt: 'Discover essential furniture pieces every new homeowner needs.',
      author: 'Kristin Watson',
      date: 'Dec 19, 2021',
      readTime: '5 min read'
    },
    {
      id: 2,
      image: '/images/post-2.jpg',
      title: 'How To Keep Your Furniture Clean',
      excerpt: 'Professional tips for maintaining and cleaning different furniture materials.',
      author: 'Robert Fox',
      date: 'Dec 15, 2021',
      readTime: '7 min read'
    },
    {
      id: 3,
      image: '/images/post-3.jpg',
      title: 'Small Space Furniture Ideas',
      excerpt: 'Maximize your living space with smart furniture choices and layouts.',
      author: 'Kristin Watson',
      date: 'Dec 12, 2021',
      readTime: '6 min read'
    }
  ];

  return (
    <div id="blog" className="blog-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-6">
            <h2 className="section-title">Recent Blog Posts</h2>
          </div>
          <div className="col-md-6 text-start text-md-end">
            <a href="#" className="more">View All Posts</a>
          </div>
        </div>

        <div className="row">
          {blogPosts.map((post) => (
            <div key={post.id} className="col-12 col-sm-6 col-md-4 mb-4 mb-md-0">
              <div className="post-entry">
                <a href="#" className="post-thumbnail">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="img-fluid rounded"
                    onError={(e) => {
                      // Fallback images
                      const fallbacks = ['/images/post-1.jpg', '/images/post-2.jpg', '/images/post-3.jpg'];
                      e.target.src = fallbacks[post.id % 3];
                    }}
                  />
                </a>
                <div className="post-content-entry">
                  <h3 className="mt-3">
                    <a href="#" className="text-dark">{post.title}</a>
                  </h3>
                  <div className="meta mb-2">
                    <span className="text-muted">
                      by <a href="#" className="text-primary">{post.author}</a>
                    </span>
                    <span className="mx-2">•</span>
                    <span className="text-muted">{post.date}</span>
                    <span className="mx-2">•</span>
                    <span className="text-muted">{post.readTime}</span>
                  </div>
                  <p className="mb-3">{post.excerpt}</p>
                  <a href="#" className="btn btn-sm btn-outline-primary">Read More →</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-lg-12">
            <div className="bg-light p-5 rounded text-center">
              <h3 className="mb-3">Subscribe to Our Newsletter</h3>
              <p className="mb-4">
                Get the latest furniture trends, design tips, and exclusive offers delivered to your inbox.
              </p>
              <div className="row justify-content-center">
                <div className="col-md-6">
                  <div className="input-group">
                    <input 
                      type="email" 
                      className="form-control" 
                      placeholder="Enter your email" 
                    />
                    <button className="btn btn-primary" type="button">
                      Subscribe
                    </button>
                  </div>
                  <small className="text-muted mt-2 d-block">
                    We respect your privacy. Unsubscribe at any time.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;