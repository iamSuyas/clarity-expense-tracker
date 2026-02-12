export interface User {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
}

export interface Transaction {
  id: number;
  amount: number;
  category: string;
  description?: string;
  transaction_type: 'income' | 'expense';
  date: string;
  user_id: number;
  created_at: string;
}

export interface TransactionCreate {
  amount: number;
  category: string;
  description?: string;
  transaction_type: 'income' | 'expense';
  date: string;
}

export interface TransactionUpdate {
  amount?: number;
  category?: string;
  description?: string;
  transaction_type?: 'income' | 'expense';
  date?: string;
}

export interface DashboardStats {
  total_income: number;
  total_expenses: number;
  balance: number;
  transaction_count: number;
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  percentage: number;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface SignupData {
  email: string;
  full_name: string;
  password: string;
}
