import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'Admin' && password === 'admin123') {
      localStorage.setItem('isAdminAuthenticated', 'true');
      navigate('/webadmin');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f6fc] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Decorative background blurs to match premium UI */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute -top-[15%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#3A5BFF]/10 blur-[120px]"></div>
         <div className="absolute top-[60%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#60A5FA]/10 blur-[100px]"></div>
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_80px_rgba(0,0,0,0.06)] border border-white/50 w-full max-w-[440px] p-10 sm:p-12 relative z-10 transition-all duration-300 hover:shadow-[0_30px_90px_rgba(0,0,0,0.08)]">
        
        <div className="flex flex-col items-center justify-center mb-10">
          <img src="/logo.png" alt="Dextro Logo" className="h-14 object-contain mb-6 drop-shadow-sm" onError={(e) => {e.target.onerror = null; e.target.src = "https://via.placeholder.com/150x50?text=LOGO"}} />
          <h2 className="text-[28px] font-bold text-slate-800 tracking-tight text-center">Admin Portal</h2>
          <p className="text-slate-500 text-center font-medium mt-1 text-sm">Sign in to manage the dashboard</p>
        </div>

        {error && (
          <div className="mb-8 bg-red-50 text-red-600 px-5 py-3.5 rounded-2xl text-[13px] font-bold border border-red-100 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 ml-1">Username</label>
            <input 
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3A5BFF]/15 focus:border-[#3A5BFF] transition-all placeholder:text-slate-400 placeholder:font-normal"
              placeholder="Enter admin username"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 ml-1">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3A5BFF]/15 focus:border-[#3A5BFF] transition-all placeholder:text-slate-400 placeholder:font-normal"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#3A5BFF] hover:bg-[#2e4be0] hover:-translate-y-0.5 active:translate-y-0 text-white font-bold text-[15px] py-4 px-6 rounded-2xl transition-all duration-200 shadow-[0_8px_20px_rgba(58,91,255,0.25)] hover:shadow-[0_12px_25px_rgba(58,91,255,0.35)] mt-4"
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
