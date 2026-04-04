import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ReceiptText, 
  Settings as SettingsIcon, 
  Sun, 
  Moon, 
  Menu, 
  X 
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { theme, setTheme, role, setRole } = useDashboard();
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle state

  const isDark = theme === 'dark';

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <ReceiptText size={20} /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* --- MOBILE HAMBURGER BUTTON --- */}
      <button 
        onClick={toggleSidebar}
        className={`fixed top-4 left-4 z-[60] p-2 rounded-lg lg:hidden shadow-lg ${
          isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'
        }`}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* --- MOBILE OVERLAY (Darkens background when sidebar is open) --- */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[40] lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* --- THE SIDEBAR --- */}
      <aside className={`
        fixed top-0 bottom-0 z-[50] w-64 transition-all duration-300 ease-in-out
        ${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'} 
        border-r lg:left-0 
        ${isOpen ? 'left-0' : '-left-full'}
      `}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <LayoutDashboard size={24} />
            </div>
            <h1 className="text-xl font-black tracking-tighter">FINANCEDASH</h1>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false); // Close on click for mobile
                }}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                    : `hover:bg-blue-600/10 ${isDark ? 'text-slate-400' : 'text-slate-500'}`
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 pt-8 border-t border-slate-800/50">
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
                isDark ? 'border-slate-800 text-slate-300 hover:bg-slate-800' : 'border-slate-100 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>

        {/* Role Switcher at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
           <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">User Mode</label>
           <select 
             value={role}
             onChange={(e) => setRole(e.target.value)}
             className={`w-full p-3 rounded-xl text-xs font-bold outline-none cursor-pointer border ${
               isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
             }`}
           >
             <option value="admin">Admin (Full)</option>
             <option value="viewer">Viewer (Read-Only)</option>
           </select>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
