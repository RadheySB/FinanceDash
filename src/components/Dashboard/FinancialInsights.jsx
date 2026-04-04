import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { TrendingUp, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

const FinancialInsights = () => {
  const { transactions, theme, currency } = useDashboard();
  const isDark = theme === 'dark';
  const symbol = currency === 'INR' ? '₹' : '$';

  // --- LOGIC: Find the biggest expense ---
  const expenses = transactions.filter(t => t.type === 'expense');
  const biggestExpense = expenses.length > 0 
    ? expenses.reduce((prev, current) => (prev.amount > current.amount) ? prev : current)
    : null;

  // --- LOGIC: Calculate Savings Rate ---
  const totalInc = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExp = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const savingsRate = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100).toFixed(1) : 0;

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {/* Insight 1: Spending Alert */}
      <div className={`p-6 rounded-2xl border flex gap-4 ${
        isDark ? 'bg-orange-500/10 border-orange-500/20' : 'bg-orange-50 border-orange-100'
      }`}>
        <div className="p-3 bg-orange-500 text-white rounded-xl h-fit">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h4 className={`font-bold mb-1 ${isDark ? 'text-orange-400' : 'text-orange-700'}`}>Top Spending Alert</h4>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Based on your data, your largest single expense was 
            <span className="font-bold mx-1 text-blue-500">{biggestExpense?.description}</span> 
            ({symbol}{biggestExpense?.amount.toLocaleString()}). Consider if this is a recurring cost!
          </p>
        </div>
      </div>

      {/* Insight 2: Balance Outlook */}
      <div className={`p-6 rounded-2xl border flex gap-4 ${
        isDark ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-100'
      }`}>
        <div className="p-3 bg-emerald-500 text-white rounded-xl h-fit">
          <TrendingUp size={24} />
        </div>
        <div>
          <h4 className={`font-bold mb-1 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>Savings Status</h4>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Great news! You are saving <span className="font-bold text-emerald-500">{savingsRate}%</span> of your total income. 
            Keep this up to reach your financial goals faster.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinancialInsights;