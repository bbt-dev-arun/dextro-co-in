import React, { useState, useEffect } from 'react';
import DataTable from './components/DataTable';
import { User } from 'lucide-react';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://dextro-online.com/dextro.co.in/API/get_contact.php");
        const data = await res.json();
        
        if (data.status) {
           setContacts(data.data || []);
        }
      } catch (error) {
        console.error("Error fetching contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const contactColumns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name', render: (row) => (
       <div className="flex items-center gap-3">
         <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center overflow-hidden border border-blue-100 shadow-sm">
            <User className="w-4 h-4 text-[#3A5BFF]" />
         </div>
         <span className="font-semibold text-[#111827]">{row.name}</span>
       </div>
    ) },
    { header: 'Email', accessor: 'email', render: (row) => <span className="text-[#6B7280] font-medium">{row.email}</span> },
    { header: 'Date', accessor: 'created_at', render: (row) => {
        const d = new Date(row.created_at);
        return <span className="text-[#6B7280] font-medium">{d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
    }},
    { header: 'Message', accessor: 'msg', render: (row) => <span className="text-[#6B7280] truncate max-w-[250px] inline-block font-medium" title={row.msg}>{row.msg}</span> },
  ];

  if (loading) {
    return <div className="flex items-center justify-center h-full pt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3A5BFF]"></div></div>;
  }

  return (
    <div className="flex flex-col gap-6">
       <DataTable 
          title="Recent Contacts" 
          columns={contactColumns} 
          data={contacts} 
          filterOptions={true} 
          dateKey="created_at"
       />
    </div>
  );
};

export default AdminContacts;
