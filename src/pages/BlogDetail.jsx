import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const estimateReadTime = (content = '') => {
  const words = content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
};

const IMG_BASE = 'https://dextro-online.com/dextro.co.in/API/';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php');
        const data = await res.json();
        if (data.status === 'success') {
          const all = (data.data || []).filter(b => parseInt(b.is_active) === 1);
          const found = all.find(b => String(b.id) === String(id));
          if (!found) { setError('Blog not found.'); return; }
          setBlog(found);
          setRelated(all.filter(b => b.id !== found.id && b.category === found.category).slice(0, 3));
        } else {
          setError('Failed to load blog.');
        }
      } catch (err) {
        setError('Network error.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [id]);

  if (loading) return (
    <div className="page-wrapper" style={{ backgroundColor: '#F8F9FA' }}>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <div className="blog-spinner" />
      </div>
      <Footer />
    </div>
  );

  if (error || !blog) return (
    <div className="page-wrapper" style={{ backgroundColor: '#F8F9FA' }}>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '8rem 1.5rem', color: '#EF4444' }}>
        <p style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>{error || 'Blog not found.'}</p>
        <Link to="/blogs" style={{ color: '#1C3B87', fontWeight: 700, textDecoration: 'underline' }}>← Back to Blogs</Link>
      </div>
      <Footer />
    </div>
  );

  const coverSrc = blog.cover_img ? `${IMG_BASE}${blog.cover_img}` : null;

  return (
    <div className="page-wrapper" style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}>
      <SEO title={blog.title} description={blog.expert || blog.title} />
      <Navbar />
      <main className="main-wrapper" style={{ overflowX: 'hidden' }}>

        {/* ── Hero ── */}
        <section className="blog-detail-hero">
          <div className="blog-detail-container">
            <Link to="/blogs" className="blog-back-link">← Back to Blogs</Link>

            <div className="blog-detail-meta">
              <span className="blog-category-pill">{blog.category || 'General'}</span>
              <span className="blog-meta-text">{formatDate(blog.created_at)}</span>
              <span className="blog-meta-text">· {estimateReadTime(blog.content)} min read</span>
            </div>

            <h1 className="blog-detail-title">{blog.title}</h1>

            {blog.expert && blog.expert !== '0' && String(blog.expert).trim() !== '' && (
              <p className="blog-detail-excerpt">{blog.expert}</p>
            )}

            <div className="blog-author-row">
              <div className="blog-author-avatar">
                {(blog.auth_name || 'D').charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="blog-author-name">{blog.auth_name || 'Dextro Team'}</div>
                <div className="blog-author-label">Author</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Cover Image ── */}
        {coverSrc && (
          <div className="blog-detail-cover-wrap">
            <img src={coverSrc} alt={blog.title} className="blog-detail-cover-img" />
          </div>
        )}

        {/* ── Content ── */}
        <section className="blog-detail-content-section">
          <div className="blog-detail-container">
            <div
              className="blog-content-render"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Tags */}
            {blog.tag && blog.tag.trim() && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid #F3F4F6' }}>
                {blog.tag.split(',').map(t => t.trim()).filter(Boolean).map((tag, i) => (
                  <span key={i} style={{
                    display: 'inline-flex', alignItems: 'center',
                    background: '#EFF6FF', color: '#2563EB',
                    padding: '0.35rem 0.9rem', borderRadius: '999px',
                    fontSize: '0.82rem', fontWeight: 700,
                    border: '1px solid #DBEAFE', letterSpacing: '0.01em'
                  }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Related Articles ── */}
        {related.length > 0 && (
          <section className="blog-related-section">
            <div className="blog-related-inner">
              <h3 className="blog-related-title">Related Articles</h3>
              <div className="blog-related-grid">
                {related.map(r => (
                  <Link key={r.id} to={`/blogs/${r.id}/${r.slug}`} className="blog-related-card">
                    {r.cover_img && (
                      <img src={`${IMG_BASE}${r.cover_img}`} alt={r.title} className="blog-related-card-img" />
                    )}
                    <div className="blog-related-card-body">
                      <p className="blog-related-card-date">{formatDate(r.created_at)}</p>
                      <h4 className="blog-related-card-title">{r.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetail;
