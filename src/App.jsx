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
  Settings, 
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
  
  // Dynamic UI Constants
  const isDark = theme === 'dark';
  const symbol = currency === 'INR' ? '₹' : '$';

  return (
    <div className={`min-h-screen flex transition-all duration-500 ${
      isDark ? 'bg-[#020617] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8">
        
        {/* --- 1. OVERVIEW TAB --- */}
        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-700">
            <header className="mb-8 flex justify-between items-end">
              <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  Financial Overview
                </h1>
                <p className="text-slate-500 text-sm">Welcome back, Radheyshyam!</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-2 ${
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
                } p-6 rounded-3xl shadow-sm border transition-all hover:translate-y-[-4px]`}>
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

            {/* Charts Section */}
            <DashboardCharts />

            {/* Transactions Section */}
            <TransactionList />

            {/* Smart Insights Section */}
            <FinancialInsights />
          </div>
        )}

        {/* --- 2. TRANSACTIONS TAB --- */}
        {activeTab === 'transactions' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <header className="mb-8">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Transaction History
              </h1>
              <p className="text-slate-500 text-sm">Manage and filter your full financial history.</p>
            </header>
            <TransactionList />
          </div>
        )}

        {/* --- 3. SETTINGS TAB --- */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-in fade-in duration-500">
            <header className="mb-8">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Account Settings
              </h1>
              <p className="text-slate-500 text-sm">Configure your dashboard preferences.</p>
            </header>

            <div className="space-y-6">
              {/* Preferences Card */}
              <div className={`${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'} p-8 rounded-3xl shadow-sm border`}>
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="text-blue-500" size={20} />
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">System Preferences</h3>
                </div>
                
                <div className={`flex items-center justify-between py-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-50'}`}>
                  <div>
                    <p className="text-sm font-medium">Currency Display</p>
                    <p className="text-xs text-slate-500">Change the global currency symbol</p>
                  </div>
                  <select 
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className={`bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl outline-none cursor-pointer hover:bg-blue-700 transition-colors`}
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-sm font-medium">Dark Mode</p>
                    <p className="text-xs text-slate-500">Enable high-contrast dark theme</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded ${isDark ? 'bg-emerald-500/20 text-emerald-500' : 'bg-slate-100 text-slate-400'}`}>
                    {isDark ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
              </div>

              {/* Profile Card */}
              <div className={`${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'} p-8 rounded-3xl shadow-sm border`}>
                <div className="flex items-center gap-3 mb-6">
                  <CircleUser className="text-blue-500" size={20} />
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Profile Info</h3>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Full Name</span>
                      <span className="font-bold">Radheyshyam</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Role Access</span>
                      <span className="font-bold capitalize text-blue-500">{role}</span>
                   </div>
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