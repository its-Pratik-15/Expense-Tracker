// Transaction types
export const TRANSACTION_TYPES = {
  INCOME: 'INCOME',
  EXPENSE: 'EXPENSE',
};

// Transaction categories
export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Business',
  'Rental',
  'Bonus',
  'Gift',
  'Other',
];

export const EXPENSE_CATEGORIES = [
  'Food',
  'Bills',
  'Travel',
  'Entertainment',
  'Shopping',
  'Healthcare',
  'Education',
  'Insurance',
  'Rent',
  'Utilities',
  'Transportation',
  'Groceries',
  'Dining',
  'Fitness',
  'Subscriptions',
  'Other',
];

// Budget status
export const BUDGET_STATUS = {
  GOOD: 'good',
  WARNING: 'warning',
  EXCEEDED: 'exceeded',
};

// Date ranges for analytics
export const DATE_RANGES = {
  LAST_7_DAYS: 'last_7_days',
  LAST_30_DAYS: 'last_30_days',
  LAST_3_MONTHS: 'last_3_months',
  LAST_6_MONTHS: 'last_6_months',
  LAST_YEAR: 'last_year',
  CURRENT_MONTH: 'current_month',
  CURRENT_YEAR: 'current_year',
  CUSTOM: 'custom',
};

// Chart colors
export const CHART_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#96CEB4', // Green
  '#FFEAA7', // Yellow
  '#DDA0DD', // Plum
  '#98D8C8', // Mint
  '#F7DC6F', // Light Yellow
  '#BB8FCE', // Light Purple
  '#85C1E9', // Light Blue
  '#82E0AA', // Light Green
  '#F8C471', // Light Orange
];

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
  },
  TRANSACTIONS: {
    BASE: '/transactions',
    STATS: '/transactions/stats',
    BY_CATEGORY: '/transactions/by-category',
    MONTHLY: '/transactions/monthly',
    EXPORT: '/transactions/export',
  },
  BUDGETS: {
    BASE: '/budgets',
    SUMMARY: '/budgets/summary',
    ALERTS: '/budgets/alerts',
    COMPARISON: '/budgets/comparison',
  },
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    SPENDING_TRENDS: '/analytics/spending-trends',
    INCOME_VS_EXPENSES: '/analytics/income-vs-expenses',
    CATEGORY_ANALYSIS: '/analytics/category-analysis',
    MONTHLY_SUMMARY: '/analytics/monthly-summary',
    YEARLY_SUMMARY: '/analytics/yearly-summary',
    SAVINGS_ANALYSIS: '/analytics/savings-analysis',
  },
};

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_PREFERENCES: 'userPreferences',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  GENERIC_ERROR: 'An unexpected error occurred.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  REGISTER_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  TRANSACTION_CREATED: 'Transaction added successfully!',
  TRANSACTION_UPDATED: 'Transaction updated successfully!',
  TRANSACTION_DELETED: 'Transaction deleted successfully!',
  BUDGET_CREATED: 'Budget created successfully!',
  BUDGET_UPDATED: 'Budget updated successfully!',
  BUDGET_DELETED: 'Budget deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

// File upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
};

// Theme colors
export const THEME_COLORS = {
  PRIMARY: '#3B82F6',
  SECONDARY: '#6B7280',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#3B82F6',
};