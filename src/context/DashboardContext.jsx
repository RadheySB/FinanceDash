import React, { createContext, useContext, useState } from 'react';
import { initialTransactions } from '../data/mockData';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState('admin');
  const [theme, setTheme] = useState('dark');
  const [currency, setCurrency] = useState('INR'); // Default to INR

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <DashboardContext.Provider value={{ 
      transactions, 
      role, setRole, 
      theme, setTheme,
      currency, setCurrency,
      balance, totalIncome, totalExpenses 
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);