import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, UploadCloud, Image as ImageIcon, Layout } from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ align: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link'],
    ['blockquote', 'code-block'],
    ['clean'],
  ],
};

const quillFormats = [
  'header', 'bold', 'italic', 'underline', 'strike',
  'align', 'list', 'link', 'blockquote', 'code-block',
];

const AdminEditBlog = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();
  const blog = state?.blog;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [title, setTitle] = useState(blog?.title || '');
  const [content, setContent] = useState(blog?.content || '');
  const [category, setCategory] = useState(blog?.category || 'General');
  const [authorName, setAuthorName] = useState(blog?.auth_name || '');
  const [excerpt, setExcerpt] = useState(blog?.expert || '');
  const [tags, setTags] = useState(blog?.tag || '');
  const [slug, setSlug] = useState(blog?.slug || '');
  const [coverImgUrl, setCoverImgUrl] = useState(blog?.cover_pic ? `https://dextro-online.com/dextro.co.in/API/${blog.cover_pic}` : '');
  const [coverImgFile, setCoverImgFile] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!blog) navigate('/webadmin/blogs');
  }, [blog, navigate]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (newTitle && !slug) {
      setSlug(newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { alert('File size must be less than 5MB'); return; }
      const reader = new FileReader();
      reader.onloadend = () => { setCoverImgFile(file); setCoverImgUrl(URL.createObjectURL(file)); };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async () => {
    if (!title || !content) { setError('Title and content are required.'); return; }
    try {
      setLoading(true); setError(''); setSuccess('');
      const formData = new FormData();
      formData.append('action', 'update');
      formData.append('id', id);
      formData.append('auth_name', authorName);
      formData.append('category', category);
      formData.append('title', title);
      formData.append('slug', slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
      formData.append('content', content);
      formData.append('tag', tags);
      formData.append('expert', excerpt);
      formData.append('is_active', blog?.is_active || 1);
      if (coverImgFile) formData.append('cover_img', coverImgFile);

      const response = await fetch('https://dextro-online.com/dextro.co.in/API/dash_blog.php', { method: 'POST', body: formData });
      const rawText = await response.text();
      try {
        const data = JSON.parse(rawText);
        if (data.status === 'success') {
          setSuccess('Blog updated successfully!');
          setTimeout(() => navigate('/webadmin/blogs'), 1500);
        } else {
          setError(data.message || 'Failed to update blog.');
        }
      } catch {
        setError('Backend Error: ' + rawText.substring(0, 150));
      }
    } catch (err) {
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!blog) return null;

  return (
    <div className="max-w-7xl mx-auto mt-4 pb-12 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/webadmin/blogs')} className="p-2 bg-white rounded-full hover:bg-gray-100 transition shadow-sm border border-gray-100 text-gray-600 flex-shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1C243B]">Edit Article</h2>
            <p className="text-gray-500 text-xs sm:text-sm">Update your existing blog post</p>
          </div>
        </div>
        <button onClick={handleUpdate} disabled={loading} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold font-bold shadow-[0_4px_12px_rgba(58,91,255,0.3)] hover:shadow-[0_6px_20px_rgba(58,91,255,0.4)] hover:-translate-y-0.5 transition-all w-full sm:w-auto shrink-0 disabled:opacity-70">
          {loading ? 'Updating...' : 'Update Post'}
        </button>
      </div>

      {error && <div className="mb-6 p-4 bg-red-50 text-red-600 border border-red-100 rounded-xl font-medium">{error}</div>}
      {success && <div className="mb-6 p-4 bg-green-50 text-green-600 border border-green-100 rounded-xl font-medium">{success}</div>}

      <div className="flex flex-col lg:flex-row gap-6 items-start">

        {/* Editor */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden w-full flex flex-col">
          <div className="p-5 sm:p-8 pb-4 border-b border-gray-100">
            <input
              type="text"
              placeholder="Enter article title..."
              value={title}
              onChange={handleTitleChange}
              className="w-full text-2xl sm:text-5xl font-bold text-gray-800 placeholder-gray-300 border-none outline-none bg-transparent"
            />
          </div>

          <div className="quill-admin-wrapper flex-1">
            <ReactQuill
              theme="snow"
              value={content}
              onChange={setContent}
              modules={quillModules}
              formats={quillFormats}
              placeholder="Write your story..."
              className="h-full"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          
          {/* Cover Image */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Cover Image</h3>
              <ImageIcon className="w-4 h-4 text-gray-400" />
            </div>
            <div
              className="border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-[14px] flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all min-h-[160px] relative overflow-hidden group"
              onClick={() => fileInputRef.current?.click()}
            >
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/png, image/jpeg, image/jpg, image/webp" />
              {coverImgUrl ? (
                <img src={coverImgUrl} alt="Cover Preview" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300" />
              ) : (
                <>
                  <UploadCloud className="w-8 h-8 text-blue-500 mb-2 group-hover:-translate-y-1 transition-transform" />
                  <p className="text-sm font-medium text-gray-700">Click to upload</p>
                  <p className="text-xs text-gray-400 mt-1 text-center">PNG, JPG up to 5MB</p>
                </>
              )}
            </div>
            {coverImgUrl && (
              <button onClick={() => { setCoverImgUrl(''); setCoverImgFile(null); }} className="w-full mt-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors">Remove Image</button>
            )}
          </div>

          {/* Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-sm font-semibold text-gray-800">Details</h3>
              <Layout className="w-4 h-4 text-gray-400" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4DB8E6] focus:ring-1 focus:ring-[#4DB8E6] outline-none text-sm text-gray-700 bg-gray-50 hover:bg-white transition-colors">
                <option value="General">General</option>
                <option value="Technology">Technology</option>
                <option value="Education">Education</option>
                <option value="News">News</option>
                <option value="Updates">Updates</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Author Name</label>
              <input type="text" value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="e.g. John Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4DB8E6] focus:ring-1 focus:ring-[#4DB8E6] outline-none text-sm text-gray-700 bg-gray-50 hover:bg-white transition-colors" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Excerpt</label>
              <textarea placeholder="Write a short summary..." value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4DB8E6] focus:ring-1 focus:ring-[#4DB8E6] outline-none text-sm text-gray-700 resize-none h-24 bg-gray-50 hover:bg-white transition-colors"></textarea>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Tags</label>
              <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Separate with commas..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4DB8E6] focus:ring-1 focus:ring-[#4DB8E6] outline-none text-sm text-gray-700 bg-gray-50 hover:bg-white transition-colors" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Slug</label>
              <input type="text" placeholder="auto-generated-slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4DB8E6] focus:ring-1 focus:ring-[#4DB8E6] outline-none text-sm text-gray-500 bg-gray-100" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminEditBlog;
