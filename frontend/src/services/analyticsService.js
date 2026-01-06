import api from './api';

export const analyticsService = {
  // Get dashboard analytics
  getDashboardAnalytics: async (params = {}) => {
    try {
      const response = await api.get('/analytics/dashboard', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get spending trends
  getSpendingTrends: async (params = {}) => {
    try {
      const response = await api.get('/analytics/spending-trends', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get income vs expenses comparison
  getIncomeVsExpenses: async (params = {}) => {
    try {
      const response = await api.get('/analytics/income-vs-expenses', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get category-wise spending analysis
  getCategoryAnalysis: async (params = {}) => {
    try {
      const response = await api.get('/analytics/category-analysis', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get monthly financial summary
  getMonthlySummary: async (year, month) => {
    try {
      const response = await api.get(`/analytics/monthly-summary/${year}/${month}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get yearly financial summary
  getYearlySummary: async (year) => {
    try {
      const response = await api.get(`/analytics/yearly-summary/${year}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get savings rate analysis
  getSavingsAnalysis: async (params = {}) => {
    try {
      const response = await api.get('/analytics/savings-analysis', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get financial goals progress
  getGoalsProgress: async () => {
    try {
      const response = await api.get('/analytics/goals-progress');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get expense predictions
  getExpensePredictions: async (params = {}) => {
    try {
      const response = await api.get('/analytics/expense-predictions', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get custom analytics report
  getCustomReport: async (reportConfig) => {
    try {
      const response = await api.post('/analytics/custom-report', reportConfig);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};