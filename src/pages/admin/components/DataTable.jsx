import React, { useState, useMemo, useRef, useEffect } from 'react';
import { isToday, isThisWeek, isThisMonth, parseISO } from 'date-fns';

const DataTable = ({ title, columns, data, filterOptions, dateKey }) => {
  const [filter, setFilter] = useState('All');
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

  // Filter logic based on selected dropdown
  const filteredData = useMemo(() => {
    if (!filterOptions || filter === 'All' || !dateKey) return data;
    
    return data.filter(item => {
      if (!item[dateKey]) return false;
      const dateStr = item[dateKey].replace(' ', 'T');
      const d = parseISO(dateStr);
      
      if (filter === 'Today') return isToday(d);
      if (filter === 'This Week') return isThisWeek(d);
      if (filter === 'This Month') return isThisMonth(d);
      return true;
    });
  }, [data, filter, filterOptions, dateKey]);

  const options = ['All', 'Today', 'This Week', 'This Month'];

  return (
    <div className="bg-white rounded-[24px] shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#EDF2F7] overflow-hidden w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between px-6 sm:px-8 py-5 sm:py-6 border-b border-gray-50 gap-4">
        <h2 className="text-xl font-bold text-[#111827] tracking-tight">{title}</h2>
        <div className="flex items-center gap-4 w-full sm:w-auto">
           {filterOptions && (
              <div className="relative w-full sm:w-auto" ref={dropdownRef}>
                  <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center justify-between gap-3 w-full sm:min-w-[130px] bg-[#f8fafc] border border-slate-200 text-slate-700 py-2.5 px-4 rounded-xl text-sm font-semibold hover:bg-slate-100 transition-all focus:outline-none focus:ring-2 focus:ring-[#3A5BFF]/30 whitespace-nowrap"
                  >
                    {filter === 'All' ? 'All Time' : filter}
                    <svg className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
        
                  {isOpen && (
                    <div className="absolute right-0 mt-2 w-full sm:w-40 bg-white border border-slate-100 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-2 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                       {options.map(opt => (
                         <button 
                            key={opt}
                            onClick={() => { setFilter(opt); setIsOpen(false); }}
                            className={`w-full text-left px-5 py-2.5 text-sm font-semibold transition-colors ${filter === opt ? 'bg-blue-50 text-[#3A5BFF] relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#3A5BFF]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                         >
                            {opt === 'All' ? 'All Time' : opt}
                         </button>
                       ))}
                    </div>
                  )}
              </div>
           )}
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden divide-y divide-gray-100">
        {filteredData.map((row, rowIndex) => (
          <div key={rowIndex} className="p-5 flex flex-col gap-3">
            {columns.map((col, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{col.header}</span>
                <div className="text-sm text-gray-700 break-words">
                  {col.render ? col.render(row) : row[col.accessor]}
                </div>
              </div>
            ))}
          </div>
        ))}
        {filteredData.length === 0 && (
          <div className="py-10 text-center text-gray-400 text-sm">
            No data available for this filter.
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              {columns.map((col, index) => (
                <th key={index} className="py-5 px-8 font-semibold text-[#1F2937] text-sm tracking-tight whitespace-nowrap">{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredData.map((row, rowIndex) => (
              <tr key={rowIndex} className="group hover:bg-blue-50/30 transition-colors">
                 {columns.map((col, colIndex) => (
                    <td key={colIndex} className="py-5 px-8 text-[#4B5563] text-sm font-medium whitespace-nowrap">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                 ))}
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="py-8 text-center text-gray-400">
                  No data available for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
