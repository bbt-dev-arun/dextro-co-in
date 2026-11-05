import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const categoryColors = {
  General:    { bg: '#EFF6FF', text: '#2563EB' },
  Technology: { bg: '#F0FDF4', text: '#16A34A' },
  Education:  { bg: '#FFF7ED', text: '#EA580C' },
  News:       { bg: '#FDF4FF', text: '#9333EA' },
  Updates:    { bg: '#F0F9FF', text: '#0284C7' },
};

const getCategoryStyle = (cat) => categoryColors[cat] || { bg: '#F3F4F6', text: '#374151' };

const estimateReadTime = (content = '') => {
  const words = content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const stripHtml = (html = '') => {
  return html
    .replace(/<[^>]+>/g, ' ')       // remove tags
    .replace(/&nbsp;/gi, ' ')        // decode &nbsp;
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')           // collapse whitespace
    .trim();
};

const getExcerpt = (blog, len = 120) => {
  const exp = blog.expert;
  if (exp && exp !== '0' && String(exp).trim() !== '') return exp;
  return stripHtml(blog.content).substring(0, len) + '...';
};

const BlogCard = ({ blog }) => {
  const catStyle = getCategoryStyle(blog.category);
  const readTime = estimateReadTime(blog.content);
  const excerpt = getExcerpt(blog, 120);
  const coverSrc = blog.cover_img ? `https://dextro-online.com/dextro.co.in/API/${blog.cover_img}` : null;

  return (
    <Link
      to={`/blogs/${blog.id}/${blog.slug}`}
      className="group block bg-white rounded-[20px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Cover */}
      <div className="relative overflow-hidden" style={{ height: '220px', backgroundColor: '#F3F4F6' }}>
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={blog.title}
            onError={(e) => { e.target.style.display = 'none'; }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <svg className="w-12 h-12 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: catStyle.bg, color: catStyle.text }}>
            {blog.category || 'General'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-400 font-medium mb-3">
          <span>{formatDate(blog.created_at)}</span>
          <span>•</span>
          <span>{readTime} min read</span>
        </div>
        <h3 className="text-gray-900 font-bold text-lg leading-snug mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-5">
          {excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              {(blog.auth_name || 'D').charAt(0).toUpperCase()}
            </div>
            <span className="text-xs text-gray-500 font-semibold">{blog.auth_name || 'Dextro Team'}</span>
          </div>
          <span className="text-xs text-blue-600 font-bold group-hover:underline">Read Article →</span>
        </div>
      </div>
    </Link>
  );
};

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'General', 'Education', 'Technology', 'News', 'Updates'];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php');
        const data = await res.json();
        if (data.status === 'success') {
          // only show active blogs
          setBlogs((data.data || []).filter(b => parseInt(b.is_active) === 1));
        } else {
          setError('Failed to load blogs.');
        }
      } catch (err) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filtered = activeCategory === 'All'
    ? blogs
    : blogs.filter(b => b.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="page-wrapper" style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}>
      <SEO title="Blogs & Articles" description="Read the latest articles, updates, and insights from the Dextro Campus team." />
      <Navbar />
      <main className="main-wrapper">

        {/* Hero */}
        <section style={{ paddingTop: '120px', paddingBottom: '60px', background: 'linear-gradient(135deg, #EBF4FF 0%, #F8F9FA 60%)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
            <div className="tag is-text" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>OUR BLOG</div>
            <h1 className="heading-style-h1" style={{ marginBottom: '1.25rem' }}>
              Insights &amp; <span style={{ color: '#1C3B87' }}>Articles</span>
            </h1>
            <p className="text-size-xlarge" style={{ color: '#4B5563', maxWidth: '560px', margin: '0 auto 2.5rem' }}>
              Stay informed with tips, updates, and education insights from the Dextro team.
            </p>

            {/* Category Filter */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.5rem 1.25rem',
                    borderRadius: '999px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backgroundColor: activeCategory === cat ? '#1C3B87' : '#ffffff',
                    color: activeCategory === cat ? '#ffffff' : '#374151',
                    boxShadow: activeCategory === cat ? '0 4px 12px rgba(28,59,135,0.25)' : '0 1px 4px rgba(0,0,0,0.08)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section style={{ maxWidth: '1200px', margin: '0 auto' }} className="blog-main-grid-section">
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
              <div style={{ width: '48px', height: '48px', border: '3px solid #E5E7EB', borderTopColor: '#1C3B87', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#EF4444' }}>{error}</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '6rem 0', color: '#6B7280' }}>
              <p style={{ fontSize: '1.1rem' }}>No articles found in this category yet.</p>
            </div>
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <Link
                  to={`/blogs/${featured.id}/${featured.slug}`}
                  className="group block bg-white rounded-[24px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300 mb-12"
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '340px' }} className="flex-col-mobile">
                    <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#EEF2FF' }} className="blog-featured-img-wrap">
                      {featured.cover_img ? (
                        <img
                          src={`https://dextro-online.com/dextro.co.in/API/${featured.cover_img}`}
                          alt={featured.title}
                          className="group-hover:scale-105 transition-transform duration-500"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#dbeafe,#e0e7ff)' }}>
                          <svg style={{ width: '64px', height: '64px', color: '#93C5FD' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg>
                        </div>
                      )}
                      <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem' }}>
                        <span style={{ backgroundColor: '#DBEAFE', color: '#1D4ED8', padding: '0.25rem 0.9rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>Featured</span>
                      </div>
                    </div>
                    <div style={{ padding: '2.5rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="blog-featured-content">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                        <span style={{ backgroundColor: getCategoryStyle(featured.category).bg, color: getCategoryStyle(featured.category).text, padding: '0.2rem 0.85rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>{featured.category || 'General'}</span>
                        <span style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>{formatDate(featured.created_at)}</span>
                        <span style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>• {estimateReadTime(featured.content)} min read</span>
                      </div>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#111827', lineHeight: 1.3, marginBottom: '1rem' }} className="group-hover:text-blue-700 transition-colors blog-featured-title">
                        {featured.title}
                      </h2>
                      <p style={{ color: '#6B7280', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                        {getExcerpt(featured, 160)}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                            {(featured.auth_name || 'D').charAt(0).toUpperCase()}
                          </div>
                          <span style={{ fontSize: '0.875rem', color: '#4B5563', fontWeight: 600 }}>{featured.auth_name || 'Dextro Team'}</span>
                        </div>
                        <span style={{ fontSize: '0.875rem', color: '#2563EB', fontWeight: 700 }}>Read Article →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Grid */}
              {rest.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.75rem' }}>
                  {rest.map(blog => <BlogCard key={blog.id} blog={blog} />)}
                </div>
              )}
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
