import React, { useState, useEffect } from 'react';
import StatCard from './components/StatCard';
import { OverviewChart } from './components/AnalyticsCharts';
import { Eye, Users, FileText, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stats
  const [stats, setStats] = useState({
    totalVisitors: 0,
    totalContacts: 0,
    todayVisitors: 0,
    todayContacts: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Contacts
        const contactRes = await fetch("https://dextro-online.com/dextro.co.in/API/get_contact.php");
        const contactData = await contactRes.json();
        
        // Fetch Visitors
        const visitorRes = await fetch("https://dextro-online.com/dextro.co.in/API/get_visitor.php?key=admin123");
        const visitorData = await visitorRes.json();

        let cData = [];
        let vData = [];

        if (contactData.status) {
           cData = contactData.data || [];
           setContacts(cData);
        }
        
        if (visitorData.status === "success") {
           vData = visitorData.data || [];
           setVisitors(vData);
        }

        // Process Stats
        const todayStr = new Date().toISOString().split('T')[0];

        const tContacts = cData.filter(c => c.created_at && c.created_at.startsWith(todayStr)).length;
        const tVisitors = vData.filter(v => v.visit_time && v.visit_time.startsWith(todayStr)).length;

        setStats({
          totalVisitors: visitorData.total || visitorData.count || vData.length,
          totalContacts: contactData.total || contactData.count || cData.length,
          todayVisitors: tVisitors,
          todayContacts: tContacts
        });

      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-full pt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3A5BFF]"></div></div>;
  }

  return (
    <div className="flex flex-col gap-6">
      
      {/* Chart and Profile Section (Moved to the top) */}
      <div className="flex flex-col xl:flex-row gap-4 sm:gap-6">
         <div className="flex-1 flex flex-col gap-4 sm:gap-6 min-w-0">
            <OverviewChart visitors={visitors} contacts={contacts} title="Overview" />
         </div>

         <div className="hidden xl:flex flex-col gap-6 w-[320px] flex-shrink-0">
             <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 p-8 flex flex-col items-center justify-center text-center flex-1 backdrop-blur-sm">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden mb-5 border-4 border-white shadow-xl relative group">
                   <img src="https://ui-avatars.com/api/?name=Admin+User&background=3A5BFF&color=fff" alt="Admin" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                   <div className="absolute inset-0 border-2 border-[#3A5BFF]/20 rounded-full"></div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Hello Admin</h3>
                <p className="text-sm text-gray-400 mt-1 font-medium italic">"Designing the future of Dextro"</p>
             </div>

             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                 <h3 className="text-sm font-bold text-gray-900">Chart Legend</h3>
                 <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-md bg-[#3A5BFF]"></div>
                    <span className="text-sm font-medium text-gray-600">Total Visitors</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-md bg-[#60A5FA]"></div>
                    <span className="text-sm font-medium text-gray-600">Form Contacts</span>
                 </div>
             </div>
         </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="Total Visitors" 
          value={stats.totalVisitors.toLocaleString()} 
          icon={<Users className="w-5 h-5" />} 
          iconColor="[#FF7A00]" 
          iconBgColor="bg-[#FFF4ED]"
          trend="+12%" subtitle="More than expected"
        />
        <StatCard 
          title="Form Submissions" 
          value={stats.totalContacts.toLocaleString()} 
          icon={<FileText className="w-5 h-5" />} 
          iconColor="[#00A76F]" 
          iconBgColor="bg-[#EAF6F0]"
          trend="+5%" subtitle="More than expected"
        />
        <StatCard 
           title="Today's Visitors" 
           value={stats.todayVisitors.toLocaleString()} 
           icon={<Eye className="w-5 h-5" />} 
           iconColor="[#8B5CF6]" 
           iconBgColor="bg-[#F3E8FF]"
           trend="+12%" subtitle="since yesterday"
        />
        <StatCard 
           title="Today's Contacts" 
           value={stats.todayContacts.toLocaleString()} 
           icon={<TrendingUp className="w-5 h-5" />} 
           iconColor="[#3A5BFF]" 
           iconBgColor="bg-[#ECF0FF]"
           trend="+8%" subtitle="since yesterday"
        />
      </div>

    </div>
  );
};

export default AdminDashboard;
