import React from 'react';

const StatCard = ({ title, value, icon, iconColor, iconBgColor, trend, subtitle }) => {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${iconBgColor} text-${iconColor} flex-shrink-0`}>
            {icon}
          </div>
          <span className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">{title}</span>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl sm:text-3xl font-black text-gray-900 leading-none">{value}</h3>
        {trend && (
          <p className="text-[10px] sm:text-xs text-gray-400 mt-2 font-medium flex items-center gap-1.5">
             <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 font-bold">{trend}</span> 
             {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
