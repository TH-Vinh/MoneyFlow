import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense, ExpenseStats, MonthlyStats } from '../models/expense.model';

const EXPENSE_API = 'http://localhost:3002/api/expenses';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  constructor(private http: HttpClient) {}

  getExpenses(filters?: {
    startDate?: string;
    endDate?: string;
    category?: string;
  }): Observable<Expense[]> {
    let params = new HttpParams();
    if (filters?.startDate) params = params.set('startDate', filters.startDate);
    if (filters?.endDate) params = params.set('endDate', filters.endDate);
    if (filters?.category) params = params.set('category', filters.category);

    return this.http.get<Expense[]>(EXPENSE_API, { params });
  }

  getExpense(id: string): Observable<Expense> {
    return this.http.get<Expense>(`${EXPENSE_API}/${id}`);
  }

  createExpense(expense: Partial<Expense>): Observable<Expense> {
    return this.http.post<Expense>(EXPENSE_API, expense);
  }

  updateExpense(id: string, expense: Partial<Expense>): Observable<Expense> {
    return this.http.put<Expense>(`${EXPENSE_API}/${id}`, expense);
  }

  deleteExpense(id: string): Observable<any> {
    return this.http.delete(`${EXPENSE_API}/${id}`);
  }

  getStats(filters?: {
    startDate?: string;
    endDate?: string;
  }): Observable<ExpenseStats> {
    let params = new HttpParams();
    if (filters?.startDate) params = params.set('startDate', filters.startDate);
    if (filters?.endDate) params = params.set('endDate', filters.endDate);

    return this.http.get<ExpenseStats>(`${EXPENSE_API}/stats/summary`, { params });
  }

  getMonthlyStats(year?: number): Observable<MonthlyStats[]> {
    let params = new HttpParams();
    if (year) params = params.set('year', year.toString());

    return this.http.get<MonthlyStats[]>(`${EXPENSE_API}/stats/monthly`, { params });
  }
}

