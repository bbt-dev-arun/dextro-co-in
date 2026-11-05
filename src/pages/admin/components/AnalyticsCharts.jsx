import React, { useState, useMemo, useRef, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, subDays, isSameDay, subMonths, isSameMonth } from 'date-fns';

export const OverviewChart = ({ visitors, contacts, title }) => {
  const [filter, setFilter] = useState('Week');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const chartData = useMemo(() => {
    if (filter === 'Today') {
       // Single bar for today
       const date = new Date();
       const vCount = (visitors || []).filter(v => v.visit_time && isSameDay(new Date(v.visit_time.replace(' ', 'T')), date)).length;
       const cCount = (contacts || []).filter(c => c.created_at && isSameDay(new Date(c.created_at.replace(' ', 'T')), date)).length;
       return [{
           name: "Today",
           visitors: vCount,
           contacts: cCount
       }];
    }

    if (filter === 'Year') {
       // Group by last 12 months
       const months = Array.from({ length: 12 }).map((_, i) => subMonths(new Date(), 11 - i));
       return months.map(date => {
          const vCount = (visitors || []).filter(v => v.visit_time && isSameMonth(new Date(v.visit_time.replace(' ', 'T')), date)).length;
          const cCount = (contacts || []).filter(c => c.created_at && isSameMonth(new Date(c.created_at.replace(' ', 'T')), date)).length;
          return {
             name: format(date, 'MMM'),
             visitors: vCount,
             contacts: cCount
          };
       });
    }

    // Default to Week (7 days) or Month (30 days)
    const days = filter === 'Month' ? 30 : 7;
    const dates = Array.from({ length: days }).map((_, i) => subDays(new Date(), (days - 1) - i));
    
    return dates.map(date => {
      const vCount = (visitors || []).filter(v => v.visit_time && isSameDay(new Date(v.visit_time.replace(' ', 'T')), date)).length;
      const cCount = (contacts || []).filter(c => c.created_at && isSameDay(new Date(c.created_at.replace(' ', 'T')), date)).length;
      
      return {
          name: format(date, days > 7 ? 'dd MMM' : 'EEEE'),
          visitors: vCount,
          contacts: cCount
      };
    });
  }, [visitors, contacts, filter]);

  const filterOptions = ['Today', 'Week', 'Month', 'Year'];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 h-[320px] sm:h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">{title || 'Overview'}</h2>
        
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-[110px] bg-[#f8fafc] border border-slate-200 text-slate-700 py-2 px-3 rounded-xl text-sm font-semibold hover:bg-slate-100 transition-all focus:outline-none focus:ring-2 focus:ring-[#3A5BFF]/30"
          >
            {filter}
            <svg className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-slate-100 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-2 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
               {filterOptions.map(opt => (
                 <button 
                    key={opt}
                    onClick={() => { setFilter(opt); setIsOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors ${filter === opt ? 'bg-blue-50 text-[#3A5BFF] relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#3A5BFF]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                 >
                    {opt}
                 </button>
               ))}
            </div>
          )}
        </div>
        
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
            <Tooltip 
               cursor={{ fill: '#f8fafc' }}
               contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
            />
            <Bar dataKey="visitors" name="Visitors" fill="#3A5BFF" radius={[4, 4, 4, 4]} barSize={filter === 'Today' ? 80 : 12} />
            <Bar dataKey="contacts" name="Contacts" fill="#60A5FA" radius={[4, 4, 4, 4]} barSize={filter === 'Today' ? 80 : 12} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
