import React, { useState, useEffect } from 'react';
import DataTable from './components/DataTable';

const AdminVisitors = () => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://dextro-online.com/dextro.co.in/API/get_visitor.php?key=admin123");
        const data = await res.json();
        if (data.status === "success") {
           setVisitors(data.data || []);
        }
      } catch (error) {
        console.error("Error fetching visitors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVisitors();
  }, []);

  const visitorColumns = [
     { header: 'ID', accessor: 'id' },
     { header: 'IP Address', accessor: 'ip_address', render: (row) => <span className="font-semibold text-[#111827]">{row.ip_address || 'Unknown'}</span>},
     { header: 'Device ID', accessor: 'device_id', render: (row) => <span className="text-[#6B7280] font-medium">{row.device_id || 'N/A'}</span> },
     { header: 'Visit Time', accessor: 'visit_time', render: (row) => {
        const d = new Date(row.visit_time);
        return <span className="text-[#6B7280] font-medium">{d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} at {d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
     }}
  ];

  if (loading) {
    return <div className="flex items-center justify-center h-full pt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3A5BFF]"></div></div>;
  }

  return (
    <div className="flex flex-col gap-6">
        <DataTable 
            title="Recent Visitors" 
            columns={visitorColumns} 
            data={visitors} 
            filterOptions={true} 
            dateKey="visit_time"
        />
    </div>
  );
};

export default AdminVisitors;
