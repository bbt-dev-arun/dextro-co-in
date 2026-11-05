import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, FileText, ExternalLink } from 'lucide-react';

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php', {
        method: 'GET'
      });
      const data = await response.json();
      if (data.status === 'success') {
        setBlogs(data.data || []);
      } else {
        setError(data.message || 'Failed to load blogs');
      }
    } catch (err) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog? This action cannot be undone.')) {
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append('action', 'delete');
      formData.append('id', id);

      const response = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php', {
        method: 'POST',
        body: formData
      });
      
      const rawText = await response.text();
      try {
        const data = JSON.parse(rawText);
        if (data.status === 'success' || data.message === 'Blog deleted successfully') {
          setBlogs(blogs.filter(b => b.id !== id));
        } else {
          alert('API Error: ' + (data.message || 'Failed to delete blog.'));
        }
      } catch (e) {
        console.error("Non-JSON Response from dash_blog.php:", rawText);
        alert('Backend Error (Non-JSON): ' + rawText.substring(0, 150) + '...');
      }
    } catch (err) {
      console.error("Fetch Exception:", err);
      alert('Network request failed: ' + err.message);
    }
  };

  const filteredBlogs = blogs.filter(b => 
    (parseInt(b.is_active) === 1) && 
    (b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     b.auth_name?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="w-full mt-4 font-sans pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1F36] tracking-tight">Blogs & Articles</h2>
          <p className="text-gray-500 mt-1.5 text-xs sm:text-sm font-medium">Manage, edit, and publish your content</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search blogs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
            />
          </div>
          <button 
            onClick={() => navigate('/webadmin/blogs/new')}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-[0_4px_12px_rgba(58,91,255,0.3)] hover:shadow-[0_6px_20px_rgba(58,91,255,0.4)] hover:-translate-y-0.5 transition-all w-full sm:w-auto shrink-0"
          >
            <Plus className="w-5 h-5 stroke-[3]" />
            <span>Add Blog</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64 bg-white/50 rounded-3xl border border-gray-100 shadow-sm backdrop-blur-sm">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1C243B]"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50/80 text-red-600 p-6 rounded-2xl shadow-sm border border-red-100 flex items-start gap-4">
          <div className="p-2 bg-red-100 rounded-lg shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Failed to load</h3>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="bg-white rounded-[24px] border border-gray-100 p-16 text-center shadow-sm flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <FileText className="w-10 h-10 text-blue-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">No articles found</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
            {searchTerm ? "We couldn't find any blogs matching your search. Try a different keyword." : "Your blog is empty. Get started by creating your very first article to share news and updates."}
          </p>
          {!searchTerm && (
            <button 
              onClick={() => navigate('/webadmin/blogs/new')}
              className="inline-flex items-center gap-2 text-white font-semibold bg-[#4DB8E6] hover:bg-[#3ca4ce] px-6 py-3 rounded-xl transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Create First Article
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-[24px] shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#EDF2F7] overflow-hidden">

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-gray-100">
            {filteredBlogs.map((blog) => (
              <div key={blog.id} className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] text-[#111827] font-semibold leading-snug truncate">{blog.title}</p>
                    <p className="text-xs text-[#9CA3AF] truncate mt-0.5">{blog.slug}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 pt-0.5">
                    <button onClick={() => window.open(`/blogs/${blog.id}/${blog.slug}`, '_blank')} className="text-gray-400 hover:text-blue-500 transition-colors"><ExternalLink className="w-4 h-4" /></button>
                    <button onClick={() => navigate('/webadmin/blogs/edit/' + blog.id, { state: { blog } })} className="text-gray-400 hover:text-blue-500 transition-colors"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(blog.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-3 py-1 bg-[#F3F4F6] text-[#4B5563] rounded-full font-medium text-[11px] border border-gray-100">{blog.category}</span>
                  <span className="text-xs text-[#9CA3AF]">{blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto px-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-left">Article</th>
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-left">Category</th>
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-left">Date</th>
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-blue-50/40 transition-colors group">
                    <td className="py-5 px-8">
                      <div className="flex flex-col max-w-[450px]">
                        <span className="text-[16px] text-[#111827] font-semibold leading-snug group-hover:text-[#3B82F6] transition-colors mb-1">{blog.title}</span>
                        <span className="text-[14px] text-[#9CA3AF] font-normal truncate block">{blog.slug}</span>
                      </div>
                    </td>
                    <td className="py-4 px-8">
                      <span className="px-4 py-1.5 bg-[#F3F4F6] text-[#4B5563] rounded-full font-medium text-[12px] border border-gray-100 shadow-sm inline-block">
                        {blog.category}
                      </span>
                    </td>
                    <td className="py-4 px-8 whitespace-nowrap">
                      <span className="text-sm font-medium text-[#4B5563]">
                        {blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Mar 23, 2026'}
                      </span>
                    </td>
                    <td className="py-4 px-8 text-right">
                      <div className="flex items-center justify-end gap-5">
                        <button onClick={() => window.open(`/blogs/${blog.id}/${blog.slug}`, '_blank')} className="text-[#9CA3AF] hover:text-[#3B82F6] transition-colors" title="View Article"><ExternalLink className="w-[18px] h-[18px]" /></button>
                        <button onClick={() => navigate('/webadmin/blogs/edit/' + blog.id, { state: { blog } })} className="text-[#9CA3AF] hover:text-[#3B82F6] transition-colors" title="Edit Article"><Edit className="w-[18px] h-[18px]" /></button>
                        <button onClick={() => handleDelete(blog.id)} className="text-[#9CA3AF] hover:text-red-500 transition-colors" title="Delete Article"><Trash2 className="w-[18px] h-[18px]" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              Showing <span className="text-gray-900">{filteredBlogs.length}</span> of <span className="text-gray-900">{blogs.length}</span> articles
            </span>
          </div>

        </div>
      )}
    </div>
  );
};

export default AdminBlogs;
