import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, AreaChart, History, Star, FileText, HelpCircle, Settings, Menu, Bell, MessageSquare, Search, LogOut, Users } from 'lucide-react';
import logoImg from '../../assets/logo.png'; // Assuming logo exists

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/webadmin/login');
  };

  const navLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/webadmin' },
    { name: 'Contacts', icon: AreaChart, path: '/webadmin/contacts' },
    { name: 'Visitors', icon: Users, path: '/webadmin/visitors' },
    { name: 'Blogs', icon: FileText, path: '/webadmin/blogs' },
    { name: 'Blog History', icon: History, path: '/webadmin/blogs/history' }
  ];

  return (
    <div className="flex bg-[#f3f6fc] min-h-screen font-sans">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1C243B] text-[#9BA1B0] transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:flex-shrink-0 flex flex-col justify-between ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div>
          {/* Logo Section */}
          <div className="flex items-center gap-3 px-6 pt-8 pb-6 text-white">
            <div className="w-10 h-10 bg-[#3A5BFF] rounded-xl flex items-center justify-center font-bold text-xl shadow-[0_4px_10px_rgba(58,91,255,0.4)]">D</div>
            <span className="text-xl font-medium tracking-wide">Analytics</span>
          </div>

          {/* Navigation */}
          <nav className="mt-4 px-4 space-y-2">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                    isActive ? 'bg-[rgba(255,255,255,0.05)] text-white font-medium border-l-4 border-[#3A5BFF]' : 'hover:bg-[rgba(255,255,255,0.02)] hover:text-white border-l-4 border-transparent'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Settings */}
        {/* <div className="p-4 mb-4">
          <NavLink
            to="/webadmin/settings"
            className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all hover:bg-[rgba(255,255,255,0.02)] hover:text-white border-l-4 border-transparent"
          >
            <Settings className="w-5 h-5" strokeWidth={2} />
            Settings
          </NavLink>
        </div> */}

        <div className="p-4 mt-auto border-t border-[rgba(255,255,255,0.05)] pt-4 mb-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 px-4 py-3 rounded-xl transition-all hover:bg-red-500/10 text-red-500 font-medium hover:text-red-400 border-l-4 border-transparent"
          >
            <LogOut className="w-5 h-5" strokeWidth={2} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4 sm:py-6 bg-transparent">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden p-2 bg-white rounded-lg shadow-sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Dextro Dashboard</h1>
          </div>

          <div className="flex items-center gap-4 lg:gap-8">
            <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2.5 w-72 shadow-sm border border-gray-100">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search for data" 
                className="bg-transparent border-none outline-none w-full text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#f3f6fc]"></span>
              </button>
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#f3f6fc]"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Pages */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 xl:px-10 pb-10 overflow-auto">
           <Outlet />
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
