import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const DashboardCharts = () => {
  const { transactions, theme, currency } = useDashboard();
  const isDark = theme === 'dark';
  const symbol = currency === 'INR' ? '₹' : '$';

  // --- DATA: Matches your "Recent Transactions" perfectly ---
  // Start: 0 -> +5000 (Salary) -> -120 (Food) -> -800 (Rent) -> -250 (Shoes) -> +1500 (Project)
  const trendData = [
    { name: 'Apr 01', balance: 5000, income: 5000, expenses: 0 },
    { name: 'Apr 02', balance: 4880, income: 0, expenses: 120 },
    { name: 'Apr 03', balance: 4080, income: 0, expenses: 800 },
    { name: 'Apr 04', balance: 3830, income: 0, expenses: 250 },
    { name: 'Apr 05', balance: 5330, income: 1500, expenses: 0 },
  ];

  // --- LOGIC: Calculate Pie Chart from Transactions ---
  const categories = transactions.reduce((acc, t) => {
    if (t.type === 'expense') {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  const pieData = Object.keys(categories).map(key => ({ 
    name: key, 
    value: categories[key] 
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6'];

  // --- UI: Custom Dark/Light Tooltip ---
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`${isDark ? 'bg-[#1e293b] border-slate-700' : 'bg-white border-slate-200'} border p-4 rounded-xl shadow-2xl`}>
          <p className={`${isDark ? 'text-white' : 'text-slate-800'} font-bold mb-2`}>{label || payload[0].name}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 mb-1 text-sm">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.payload.fill }}></div>
              <span className="text-slate-400">{entry.name}:</span>
              <span className={isDark ? 'text-white' : 'text-slate-800'}>{symbol}{entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      
      {/* 1. BALANCE TREND CARD */}
      <div className={`p-6 rounded-2xl shadow-sm border transition-all duration-500 ${
        isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <h3 className={`text-[10px] font-bold uppercase tracking-widest mb-6 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Balance Trend ({currency})
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1e293b" : "#f1f5f9"} />
              <XAxis dataKey="name" stroke={isDark ? "#475569" : "#94a3b8"} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={isDark ? "#475569" : "#94a3b8"} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${symbol}${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
              
              <Area type="monotone" dataKey="balance" stroke="#f59e0b" strokeWidth={3} fill="url(#colorBalance)" name="Balance" />
              <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fill="transparent" name="Income" />
              <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" fill="transparent" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. SPENDING BREAKDOWN CARD */}
      <div className={`p-6 rounded-2xl shadow-sm border transition-all duration-500 ${
        isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <h3 className={`text-[10px] font-bold uppercase tracking-widest mb-6 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Spending Breakdown
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="bottom" align="center" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default DashboardCharts;