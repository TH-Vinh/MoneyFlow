export interface Expense {
  _id?: string;
  userId: string;
  amount: number;
  description: string;
  category: string;
  date: Date | string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ExpenseStats {
  total: number;
  count: number;
  average: number;
  byCategory: { [key: string]: number };
}

export interface MonthlyStats {
  month: string;
  monthName: string;
  monthNumber: number;
  total: number;
  count: number;
  average: number;
  byCategory: { [key: string]: number };
}

