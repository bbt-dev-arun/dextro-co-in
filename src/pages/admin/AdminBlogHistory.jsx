import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, ExternalLink, RotateCcw, Trash2 } from 'lucide-react';

const AdminBlogHistory = () => {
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

  const handleRestore = async (id) => {
    if (!window.confirm('Are you sure you want to restore this blog?')) {
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append('action', 'update');
      formData.append('id', id);
      formData.append('is_active', 1);

      const response = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        setBlogs(blogs.map(b => b.id === id ? { ...b, is_active: 1 } : b));
      } else {
        alert('Failed to restore blog: ' + data.message);
      }
    } catch (err) {
      alert('Network error: ' + err.message);
    }
  };

  const filteredBlogs = blogs.filter(b => 
    (parseInt(b.is_active) === 0) && 
    (b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     b.auth_name?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="w-full mt-4 font-sans pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-[#1A1F36] tracking-tight">Blog History</h2>
          <p className="text-gray-500 mt-2 text-sm font-medium">View and restore previously deleted articles</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search history..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64 bg-white/50 rounded-3xl border border-gray-100 shadow-sm backdrop-blur-sm">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1C243B]"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50/80 text-red-600 p-6 rounded-2xl shadow-sm border border-red-100 flex items-start gap-4">
          <div className="p-2 bg-red-100 rounded-lg shrink-0">
             <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Failed to load</h3>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="bg-white rounded-[24px] border border-gray-100 p-16 text-center shadow-sm flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <RotateCcw className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">No history found</h3>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
            {searchTerm ? "No deleted blogs match your search." : "There are no inactive or deleted articles in your history."}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-[24px] shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#EDF2F7] overflow-hidden">

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-gray-100">
            {filteredBlogs.map((blog) => (
              <div key={blog.id} className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] text-[#9CA3AF] font-semibold leading-snug line-through truncate">{blog.title}</p>
                    <p className="text-xs text-[#D1D5DB] truncate mt-0.5">{blog.slug}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 pt-0.5">
                    <button onClick={() => handleRestore(blog.id)} className="text-gray-400 hover:text-blue-500 transition-colors" title="Restore"><RotateCcw className="w-4 h-4" /></button>
                    <button className="text-gray-300 cursor-not-allowed" title="Permanent Delete (Not Implemented)"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-3 py-1 bg-[#F9FAFB] text-[#9CA3AF] rounded-full font-medium text-[11px] border border-gray-100">{blog.category}</span>
                  <span className="text-xs text-[#9CA3AF]">{blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}</span>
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
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-left">Deleted Date</th>
                  <th className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="py-5 px-8">
                      <div className="flex flex-col max-w-[450px]">
                        <span className="text-[16px] text-[#9CA3AF] font-semibold leading-snug line-through mb-1">{blog.title}</span>
                        <span className="text-[14px] text-[#D1D5DB] font-normal truncate block">{blog.slug}</span>
                      </div>
                    </td>
                    <td className="py-4 px-8">
                      <span className="px-4 py-1.5 bg-[#F9FAFB] text-[#9CA3AF] rounded-full font-medium text-[12px] border border-gray-100 inline-block">
                        {blog.category}
                      </span>
                    </td>
                    <td className="py-4 px-8 whitespace-nowrap">
                      <span className="text-sm font-medium text-[#9CA3AF]">
                        {blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-8 text-right">
                      <div className="flex items-center justify-end gap-5">
                        <button onClick={() => handleRestore(blog.id)} className="text-[#9CA3AF] hover:text-[#3B82F6] transition-colors" title="Restore Article"><RotateCcw className="w-[18px] h-[18px]" /></button>
                        <button className="text-[#9CA3AF] cursor-not-allowed opacity-30" title="Permanent Delete (Not Implemented)"><Trash2 className="w-[18px] h-[18px]" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50">
            <span className="text-xs font-semibold text-gray-500">
              Showing <span className="text-gray-900">{filteredBlogs.length}</span> archived articles
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlogHistory;
