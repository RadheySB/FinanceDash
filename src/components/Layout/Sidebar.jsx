import React from 'react';
import { LayoutDashboard, Receipt, Settings, UserCircle, Sun, Moon } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { role, setRole, theme, setTheme } = useDashboard();

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 flex flex-col p-6 z-50">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-blue-600 p-2 rounded-lg text-white"><LayoutDashboard size={20} /></div>
        <span className="text-xl font-bold text-white uppercase tracking-tighter">FinanceDash</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}

        {/* --- NEW THEME TOGGLE BUTTON --- */}
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="w-full flex items-center gap-3 px-4 py-3 mt-4 rounded-xl border border-slate-800 hover:bg-slate-800 transition-all text-slate-400 hover:text-white"
        >
          {theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}
          <span className="font-medium">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">User Mode</p>
          <select 
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-slate-700 text-xs text-white rounded-lg px-2 py-2 outline-none cursor-pointer"
          >
            <option value="admin">Admin (Full)</option>
            <option value="viewer">Viewer (Read)</option>
          </select>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;