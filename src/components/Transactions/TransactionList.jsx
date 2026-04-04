import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Search, Plus, Download } from 'lucide-react';

const TransactionList = () => {
  const { transactions, role, theme, currency } = useDashboard();
  const [searchTerm, setSearchTerm] = useState("");
  
  const isDark = theme === 'dark';
  const symbol = currency === 'INR' ? '₹' : '$';

  // Simulation: Show what would happen on download
  const handleDownload = () => {
    const fileName = `transactions_${new Date().toISOString().split('t')[0]}.csv`;
    alert(`Downloading ${fileName}...\n\nFormat: CSV\nTotal Records: ${transactions.length}`);
  };

  const handleAddClick = () => {
    alert(`Add Transaction: Opening form...`);
  };

  const filtered = transactions.filter(t => 
    t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`rounded-2xl shadow-sm border overflow-hidden transition-all duration-500 ${
      isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'
    }`}>
      <div className={`p-6 border-b flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isDark ? 'border-slate-800' : 'border-slate-100'
      }`}>
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
          Recent Transactions
        </h3>
        
        <div className="flex items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text"
              placeholder="Search..."
              className={`pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-48 transition-colors ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* --- DOWNLOAD BUTTON (For Everyone) --- */}
          <button 
            onClick={handleDownload}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 border ${
              isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* --- ADD BUTTON (Admin Only) --- */}
          {role === 'admin' && (
            <button 
              onClick={handleAddClick}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-600/20"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Table ... (Keep the rest of the table code the same) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className={`${isDark ? 'bg-slate-900/50 text-slate-500' : 'bg-slate-50 text-slate-400'} text-[10px] uppercase font-bold tracking-widest`}>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-100'}`}>
            {filtered.map((t) => (
              <tr key={t.id} className={`${isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50'} transition-colors`}>
                <td className={`px-6 py-4 text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t.date}</td>
                <td className={`px-6 py-4 text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{t.description}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {t.category}
                  </span>
                </td>
                <td className={`px-6 py-4 text-sm font-bold text-right ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {t.type === 'income' ? '+' : '-'}{symbol}{t.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;