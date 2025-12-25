import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';
import { saveUserData, getUserData, clearUserData } from '../services/storage';

const AuthContext = createContext({});

// Demo credentials for offline/no-backend mode
const DEMO_CREDENTIALS = {
  email: 'test@pocketexpense.com',
  password: 'test123456'
};

const DEMO_USER = {
  id: 'demo-user-123',
  name: 'Demo User',
  email: 'test@pocketexpense.com',
  monthlyBudget: 10000
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const userData = await getUserData();
      
      if (token && userData) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token, user: userData } = response.data;
      
      await AsyncStorage.setItem('authToken', token);
      await saveUserData(userData);
      setUser(userData);
      setIsDemoMode(false);
      
      return { success: true };
    } catch (error) {
      // Check if it's a network error (backend not available)
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        // Try demo credentials
        if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
          await AsyncStorage.setItem('authToken', 'demo-token');
          await AsyncStorage.setItem('demoMode', 'true');
          await saveUserData(DEMO_USER);
          setUser(DEMO_USER);
          setIsDemoMode(true);
          return { success: true, demoMode: true, message: '⚠️ Running in Demo Mode (Backend Offline)' };
        }
        return { 
          success: false, 
          message: 'Backend is offline. Use demo credentials:\nEmail: test@pocketexpense.com\nPassword: test123456' 
        };
      }
      
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register({ name, email, password });
      const { token, user: userData } = response.data;
      
      await AsyncStorage.setItem('authToken', token);
      await saveUserData(userData);
      setUser(userData);
      setIsDemoMode(false);
      
      return { success: true };
    } catch (error) {
      // Check if it's a network error (backend not available)
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        return { 
          success: false, 
          message: 'Backend is offline. Please use existing demo account:\nEmail: test@pocketexpense.com\nPassword: test123456' 
        };
      }
      
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('demoMode');
      await clearUserData();
      setUser(null);
      setIsDemoMode(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUserBudget = async (budget) => {
    try {
      const demoMode = await AsyncStorage.getItem('demoMode');
      if (demoMode === 'true') {
        const updatedUser = { ...user, monthlyBudget: budget };
        await saveUserData(updatedUser);
        setUser(updatedUser);
        return { success: true };
      }
      
      const response = await authAPI.updateBudget(budget);
      const updatedUser = response.data.user;
      await saveUserData(updatedUser);
      setUser(updatedUser);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to update budget' };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUserBudget,
        isDemoMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
