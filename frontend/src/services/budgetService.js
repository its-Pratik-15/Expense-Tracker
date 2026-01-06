import api from './api';

export const budgetService = {
  // Get all budgets
  getBudgets: async (params = {}) => {
    try {
      const response = await api.get('/budgets', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get budget by ID
  getBudget: async (id) => {
    try {
      const response = await api.get(`/budgets/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create new budget
  createBudget: async (budgetData) => {
    try {
      const response = await api.post('/budgets', budgetData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update budget
  updateBudget: async (id, budgetData) => {
    try {
      const response = await api.put(`/budgets/${id}`, budgetData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete budget
  deleteBudget: async (id) => {
    try {
      const response = await api.delete(`/budgets/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get budget for specific month and category
  getBudgetByMonthCategory: async (month, category) => {
    try {
      const response = await api.get(`/budgets/month/${month}/category/${category}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get budget summary for a month
  getBudgetSummary: async (month) => {
    try {
      const response = await api.get(`/budgets/summary/${month}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get budget alerts (over-budget categories)
  getBudgetAlerts: async () => {
    try {
      const response = await api.get('/budgets/alerts');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get budget vs actual spending comparison
  getBudgetComparison: async (params = {}) => {
    try {
      const response = await api.get('/budgets/comparison', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};