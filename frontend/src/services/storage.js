import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  PENDING_EXPENSES: '@pending_expenses',
  USER_DATA: '@user_data',
  AUTH_TOKEN: '@auth_token',
};

// Store expense locally when offline
export const savePendingExpense = async (expense) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEYS.PENDING_EXPENSES);
    const pendingExpenses = existing ? JSON.parse(existing) : [];
    
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      isPending: true,
      createdAt: new Date().toISOString(),
    };
    
    pendingExpenses.push(newExpense);
    await AsyncStorage.setItem(STORAGE_KEYS.PENDING_EXPENSES, JSON.stringify(pendingExpenses));
    
    return newExpense;
  } catch (error) {
    console.error('Error saving pending expense:', error);
    throw error;
  }
};

// Get all pending expenses
export const getPendingExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.PENDING_EXPENSES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting pending expenses:', error);
    return [];
  }
};

// Clear pending expenses after sync
export const clearPendingExpenses = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.PENDING_EXPENSES);
  } catch (error) {
    console.error('Error clearing pending expenses:', error);
  }
};

// User data storage
export const saveUserData = async (userData) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const getUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

export const clearUserData = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.AUTH_TOKEN,
      STORAGE_KEYS.PENDING_EXPENSES,
    ]);
  } catch (error) {
    console.error('Error clearing user data:', error);
  }
};
