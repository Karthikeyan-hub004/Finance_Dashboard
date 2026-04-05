import { createContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      try {
        return JSON.parse(savedTransactions);
      } catch (error) {
        return mockTransactions;
      }
    }
    return mockTransactions;
  });
  const [role, setRole] = useState(() => localStorage.getItem('role') || 'viewer');
  const [filters, setFilters] = useState({
    category: 'All',
    search: ''
  });

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save role to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  const getFilteredTransactions = () => {
    return transactions.filter(trans => {
      const matchesCategory = filters.category === 'All' || trans.category === filters.category;
      const matchesSearch = trans.category.toLowerCase().includes(filters.search.toLowerCase()) ||
                           trans.type.toLowerCase().includes(filters.search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const getSummaryData = () => {
    const filtered = getFilteredTransactions();
    const totalIncome = filtered
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = filtered
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalBalance = totalIncome - totalExpense;

    return {
      totalBalance,
      totalIncome,
      totalExpense,
      savings: totalIncome - totalExpense,
    };
  };

  const getChartData = () => {
    // Line chart data - balance over time
    let balance = 0;
    const lineData = transactions.map(trans => {
      if (trans.type === 'income') {
        balance += trans.amount;
      } else {
        balance -= trans.amount;
      }
      return {
        date: trans.date,
        balance: balance
      };
    });

    // Pie chart data - spending by category
    const categorySpending = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(trans => {
        categorySpending[trans.category] = (categorySpending[trans.category] || 0) + trans.amount;
      });

    const pieData = Object.entries(categorySpending).map(([name, value]) => ({
      name,
      value
    }));

    return { lineData, pieData };
  };

  const getInsights = () => {
    const filtered = getFilteredTransactions();
    const expensesByCategory = {};
    
    filtered
      .filter(t => t.type === 'expense')
      .forEach(trans => {
        expensesByCategory[trans.category] = (expensesByCategory[trans.category] || 0) + trans.amount;
      });

    const highestSpendingCategory = Object.entries(expensesByCategory).length > 0
      ? Object.entries(expensesByCategory).reduce((a, b) => a[1] > b[1] ? a : b)[0]
      : 'N/A';

    const summary = getSummaryData();

    return {
      highestSpendingCategory,
      totalTransactions: filtered.length,
      totalIncome: summary.totalIncome,
      totalExpense: summary.totalExpense,
      savings: summary.savings
    };
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      ...transaction
    };
    setTransactions([...transactions, newTransaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const value = {
    transactions,
    role,
    setRole,
    filters,
    setFilters,
    getFilteredTransactions,
    getSummaryData,
    getChartData,
    getInsights,
    addTransaction,
    deleteTransaction,
    updateTransaction
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};
