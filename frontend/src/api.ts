import axios from 'axios';
import { User, Transaction, TransactionCreate, TransactionUpdate, DashboardStats, CategoryBreakdown, MonthlyData, LoginCredentials, SignupData } from '../types';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const formData = new FormData();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);
    const response = await axios.post(`${API_URL}/auth/login`, formData);
    return response.data;
  },

  signup: async (data: SignupData) => {
    const response = await axios.post(`${API_URL}/auth/signup`, data);
    return response.data;
  },

  getMe: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Transactions API
export const transactionsAPI = {
  getAll: async (filters?: { category?: string; type?: string; startDate?: string; endDate?: string }): Promise<Transaction[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.type) params.append('transaction_type', filters.type);
    if (filters?.startDate) params.append('start_date', filters.startDate);
    if (filters?.endDate) params.append('end_date', filters.endDate);
    
    const response = await api.get(`/transactions?${params.toString()}`);
    return response.data;
  },

  getById: async (id: number): Promise<Transaction> => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  create: async (data: TransactionCreate): Promise<Transaction> => {
    const response = await api.post('/transactions', data);
    return response.data;
  },

  update: async (id: number, data: TransactionUpdate): Promise<Transaction> => {
    const response = await api.put(`/transactions/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/transactions/${id}`);
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  getCategoryBreakdown: async (type: 'income' | 'expense'): Promise<CategoryBreakdown[]> => {
    const response = await api.get(`/dashboard/categories/${type}`);
    return response.data;
  },

  getMonthlySummary: async (months?: number): Promise<MonthlyData[]> => {
    const params = months ? `?months=${months}` : '';
    const response = await api.get(`/dashboard/monthly${params}`);
    return response.data;
  },
};

// Categories API
export const categoriesAPI = {
  getAll: async (): Promise<string[]> => {
    const response = await api.get('/categories');
    return response.data;
  },
};

export default api;
