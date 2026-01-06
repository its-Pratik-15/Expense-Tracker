import api from './api';

export const transactionService = {
  // Get all transactions with optional filters
  getTransactions: async (params = {}) => {
    try {
      const response = await api.get('/transactions', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get transaction by ID
  getTransaction: async (id) => {
    try {
      const response = await api.get(`/transactions/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create new transaction
  createTransaction: async (transactionData) => {
    try {
      const response = await api.post('/transactions', transactionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update transaction
  updateTransaction: async (id, transactionData) => {
    try {
      const response = await api.put(`/transactions/${id}`, transactionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete transaction
  deleteTransaction: async (id) => {
    try {
      const response = await api.delete(`/transactions/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get transaction statistics
  getTransactionStats: async (params = {}) => {
    try {
      const response = await api.get('/transactions/stats', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get transactions by category
  getTransactionsByCategory: async (params = {}) => {
    try {
      const response = await api.get('/transactions/by-category', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get monthly transaction summary
  getMonthlyTransactions: async (year, month) => {
    try {
      const response = await api.get(`/transactions/monthly/${year}/${month}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Export transactions
  exportTransactions: async (format = 'csv', params = {}) => {
    try {
      const response = await api.get('/transactions/export', {
        params: { ...params, format },
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};