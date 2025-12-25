import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { expenseAPI } from '../services/api';
import { 
  savePendingExpense, 
  getPendingExpenses, 
  clearPendingExpenses 
} from '../services/storage';
import { DEMO_EXPENSES } from '../services/demoData';

const ExpenseContext = createContext({});

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    checkDemoMode();
  }, []);

  const checkDemoMode = async () => {
    const demoMode = await AsyncStorage.getItem('demoMode');
    if (demoMode === 'true') {
      setIsDemoMode(true);
      setExpenses(DEMO_EXPENSES);
    }
  };

  const syncPendingExpenses = async () => {
    try {
      const pending = await getPendingExpenses();
      
      if (pending.length > 0) {
        for (const expense of pending) {
          try {
            await expenseAPI.create(expense);
          } catch (error) {
            console.error('Failed to sync expense:', error);
          }
        }
        
        await clearPendingExpenses();
        await fetchExpenses();
      }
    } catch (error) {
      console.error('Sync failed:', error);
    }
  };

  const fetchExpenses = async (filters = {}) => {
    setLoading(true);
    try {
      // Check if in demo mode
      const demoMode = await AsyncStorage.getItem('demoMode');
      if (demoMode === 'true') {
        // Use demo data with filters
        let filteredExpenses = [...DEMO_EXPENSES];
        
        if (filters.view === 'daily') {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          filteredExpenses = filteredExpenses.filter(exp => {
            const expDate = new Date(exp.date);
            expDate.setHours(0, 0, 0, 0);
            return expDate.getTime() === today.getTime();
          });
        } else if (filters.view === 'monthly') {
          const now = new Date();
          const currentMonth = now.getMonth();
          const currentYear = now.getFullYear();
          filteredExpenses = filteredExpenses.filter(exp => {
            const expDate = new Date(exp.date);
            return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
          });
        }
        
        if (filters.category) {
          filteredExpenses = filteredExpenses.filter(exp => exp.category === filters.category);
        }
        
        setExpenses(filteredExpenses);
        setLoading(false);
        return;
      }
      
      const response = await expenseAPI.getAll(filters);
      setExpenses(response.data.expenses);
    } catch (error) {
      console.error('Fetch expenses failed:', error);
      // If fetch fails, try demo mode
      const demoMode = await AsyncStorage.getItem('demoMode');
      if (demoMode === 'true') {
        setExpenses(DEMO_EXPENSES);
      }
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      // Check if in demo mode
      const demoMode = await AsyncStorage.getItem('demoMode');
      if (demoMode === 'true') {
        const newExpense = {
          _id: `demo-exp-${Date.now()}`,
          ...expenseData,
          createdAt: new Date().toISOString()
        };
        setExpenses(prev => [newExpense, ...prev]);
        return { success: true, demoMode: true };
      }
      
      if (isOnline) {
        const response = await expenseAPI.create(expenseData);
        setExpenses(prev => [response.data.expense, ...prev]);
        return { success: true };
      } else {
        // Save locally when offline
        const pendingExpense = await savePendingExpense(expenseData);
        setExpenses(prev => [pendingExpense, ...prev]);
        return { success: true, offline: true };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to add expense' 
      };
    }
  };

  const updateExpense = async (id, expenseData) => {
    try {
      const response = await expenseAPI.update(id, expenseData);
      setExpenses(prev => 
        prev.map(exp => exp._id === id ? response.data.expense : exp)
      );
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to update expense' 
      };
    }
  };

  const deleteExpense = async (id) => {
    try {
      await expenseAPI.delete(id);
      setExpenses(prev => prev.filter(exp => exp._id !== id));
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to delete expense' 
      };
    }
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        loading,
        isOnline,
        isDemoMode,
        fetchExpenses,
        addExpense,
        updateExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within ExpenseProvider');
  }
  return context;
};
