import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import DashboardCharts from './components/Dashboard/DashboardCharts';
import TransactionList from './components/Transactions/TransactionList';
import FinancialInsights from './components/Dashboard/FinancialInsights';
import { useDashboard } from './context/DashboardContext';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  ShieldCheck, 
  CircleUser 
} from 'lucide-react';

function App() {
  const { 
    balance, 
    totalIncome, 
    totalExpenses, 
    theme, 
    currency, 
    setCurrency, 
    role 
  } = useDashboard();
  
  const [activeTab, setActiveTab] = useState('overview');
  
  const isDark = theme === 'dark';
  const symbol = currency === 'INR' ? '₹' : '$';

  return (
    <div className={`min-h-[100dvh] w-full flex transition-colors duration-500 ${
      isDark ? 'bg-[#020617] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Sidebar now handles its own mobile toggle state */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* MODIFIED: 
          - lg:ml-64: Margin only on large screens.
          - pt-20: Space for the hamburger button on mobile.
          - lg:pt-8: Standard padding on desktop.
      */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 pt-20 lg:pt-8 pb-24">
        
        {/* --- OVERVIEW TAB --- */}
        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-700 max-w-7xl mx-auto">
            <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
              <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  Financial Overview
                </h1>
                <p className="text-slate-500 text-sm">Welcome back, Radheyshyam!</p>
              </div>
              <div className={`w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-2 ${
                isDark ? 'bg-slate-900 text-slate-400 border border-slate-800' : 'bg-white text-slate-500 border border-slate-200'
              }`}>
                <ShieldCheck size={14} className="text-blue-500" />
                {role} Access
              </div>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { label: 'Total Balance', val: balance, color: 'text-blue-500', bg: 'bg-blue-500/10', icon: <Wallet size={24}/> },
                { label: 'Income', val: totalIncome, color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: <ArrowUpCircle size={24}/> },
                { label: 'Expenses', val: totalExpenses, color: 'text-rose-500', bg: 'bg-rose-500/10', icon: <ArrowDownCircle size={24}/> }
              ].map((card, i) => (
                <div key={i} className={`${
                  isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'
                } p-6 rounded-3xl shadow-sm border transition-all hover:scale-[1.01]`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 rounded-xl ${card.bg} ${card.color}`}>{card.icon}</div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{card.label}</span>
                  </div>
                  <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                    {symbol}{card.val.toLocaleString()}
                  </h2>
                </div>
              ))}
            </div>

            <DashboardCharts />
            <TransactionList />
            <FinancialInsights />
          </div>
        )}

        {/* --- TRANSACTIONS TAB --- */}
        {activeTab === 'transactions' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <header className="mb-8">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Transaction History
              </h1>
              <p className="text-slate-500 text-sm">Full record of all financial activity.</p>
            </header>
            <TransactionList />
          </div>
        )}

        {/* --- SETTINGS TAB --- */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
            <header className="mb-8">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Account Settings
              </h1>
            </header>

            <div className="space-y-6">
              <div className={`${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'} p-6 md:p-8 rounded-3xl shadow-sm border`}>
                <h3 className="text-xs font-bold text-slate-500 uppercase mb-6 tracking-widest">Preferences</h3>
                <div className="flex items-center justify-between py-4 border-b border-slate-800/20">
                  <p className="text-sm font-medium">Currency Symbol</p>
                  <select 
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className={`bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl outline-none cursor-pointer hover:bg-blue-700 transition-all`}
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-4">
                  <p className="text-sm font-medium">Profile Name</p>
                  <span className="font-bold text-sm">Radheyshyam</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
