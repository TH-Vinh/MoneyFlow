import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../services/expense.service';
import { CurrencyService } from '../../services/currency.service';
import { SettingsService } from '../../services/settings.service';
import { Expense } from '../../models/expense.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-expense-list',
  template: `
    <div class="container">
      <div class="page-header">
        <div>
          <h1>Quản lý Chi tiêu</h1>
          <p class="subtitle">Theo dõi và quản lý tất cả chi tiêu của bạn</p>
        </div>
        <button class="btn btn-primary" routerLink="/expenses/new">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Thêm chi tiêu mới
        </button>
      </div>

      <div class="card filters-card">
        <div class="filters-grid">
          <div class="filter-item">
            <label>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
              Danh mục
            </label>
            <select [(ngModel)]="selectedCategory" (change)="loadExpenses()">
              <option value="">Tất cả</option>
              <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
            </select>
          </div>
          <div class="filter-item">
            <label>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Từ ngày
            </label>
            <input type="date" [(ngModel)]="startDate" (change)="loadExpenses()" />
          </div>
          <div class="filter-item">
            <label>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Đến ngày
            </label>
            <input type="date" [(ngModel)]="endDate" (change)="loadExpenses()" />
          </div>
        </div>
      </div>

      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>

      <div *ngIf="!loading && expenses.length === 0" class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
        <h3>Chưa có chi tiêu nào</h3>
        <p>Bắt đầu bằng cách thêm chi tiêu đầu tiên của bạn</p>
        <button class="btn btn-primary" routerLink="/expenses/new">
          Thêm chi tiêu ngay
        </button>
      </div>

      <div *ngIf="!loading && expenses.length > 0" class="expense-list">
        <div *ngFor="let expense of expenses; let i = index" class="expense-card card fade-in" [style.animation-delay]="i * 0.05 + 's'">
          <div class="expense-main">
            <div class="expense-icon" [class]="'icon-' + getCategoryColor(expense.category)">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div class="expense-info">
              <h3>{{ expense.description }}</h3>
              <div class="expense-meta">
                <span class="category-badge" [class]="'badge-' + getCategoryColor(expense.category)">
                  {{ expense.category }}
                </span>
                <span class="expense-date">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {{ formatDate(expense.date) }}
                </span>
              </div>
            </div>
          </div>
          <div class="expense-actions">
            <span class="expense-amount">{{ formatCurrency(expense.amount) }}</span>
            <div class="action-buttons">
              <button class="btn btn-sm btn-outline" (click)="editExpense(expense._id!)" title="Sửa">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn btn-sm btn-danger" (click)="deleteExpense(expense._id!)" title="Xóa">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .page-header h1 {
      font-size: 32px;
      margin-bottom: 8px;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      color: var(--text-secondary);
      font-size: 16px;
    }

    .filters-card {
      margin-bottom: 24px;
    }

    .filters-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }

    .filter-item {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .filter-item label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .filter-item label svg {
      color: var(--text-secondary);
    }

    .filter-item select,
    .filter-item input {
      padding: 10px 14px;
      border: 2px solid var(--border-color);
      border-radius: var(--radius-md);
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .filter-item select:focus,
    .filter-item input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .loading-container {
      text-align: center;
      padding: 60px 20px;
    }

    .loading-container p {
      margin-top: 16px;
      color: var(--text-secondary);
    }

    .expense-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .expense-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      transition: all 0.3s ease;
    }

    .expense-card:hover {
      transform: translateX(4px);
    }

    .expense-main {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
    }

    .expense-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .icon-primary { background: rgba(99, 102, 241, 0.1); color: var(--primary-color); }
    .icon-success { background: rgba(16, 185, 129, 0.1); color: var(--success-color); }
    .icon-danger { background: rgba(239, 68, 68, 0.1); color: var(--danger-color); }
    .icon-warning { background: rgba(245, 158, 11, 0.1); color: var(--warning-color); }
    .icon-info { background: rgba(59, 130, 246, 0.1); color: var(--info-color); }

    .expense-info {
      flex: 1;
    }

    .expense-info h3 {
      font-size: 18px;
      margin-bottom: 8px;
      color: var(--text-primary);
    }

    .expense-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .expense-date {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--text-secondary);
      font-size: 13px;
    }

    .expense-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .expense-amount {
      font-size: 24px;
      font-weight: 700;
      color: var(--danger-color);
      min-width: 140px;
      text-align: right;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
    }

    .empty-state svg {
      color: var(--text-secondary);
      opacity: 0.5;
      margin-bottom: 24px;
    }

    .empty-state h3 {
      margin-bottom: 12px;
      color: var(--text-primary);
    }

    .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 32px;
    }

    @media (max-width: 768px) {
      .expense-card {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .expense-actions {
        width: 100%;
        justify-content: space-between;
      }

      .expense-amount {
        min-width: auto;
        text-align: left;
      }
    }
  `]
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];
  loading = false;
  selectedCategory = '';
  startDate = '';
  endDate = '';
  categories = ['Ăn uống', 'Giao thông', 'Mua sắm', 'Giải trí', 'Y tế', 'Giáo dục', 'Hóa đơn', 'Khác'];

  constructor(
    private expenseService: ExpenseService,
    private currencyService: CurrencyService,
    private settingsService: SettingsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses(): void {
    this.loading = true;
    const filters: any = {};
    if (this.selectedCategory) filters.category = this.selectedCategory;
    if (this.startDate) filters.startDate = this.startDate;
    if (this.endDate) filters.endDate = this.endDate;

    this.expenseService.getExpenses(filters).subscribe({
      next: (data) => {
        this.expenses = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading expenses:', err);
        this.loading = false;
      }
    });
  }

  editExpense(id: string): void {
    this.router.navigate(['/expenses/edit', id]);
  }

  deleteExpense(id: string): void {
    if (confirm('Bạn có chắc chắn muốn xóa chi tiêu này?')) {
      this.expenseService.deleteExpense(id).subscribe({
        next: () => {
          this.loadExpenses();
        },
        error: (err) => {
          console.error('Error deleting expense:', err);
          alert('Xóa chi tiêu thất bại');
        }
      });
    }
  }

  formatCurrency(amount: number): string {
    return this.currencyService.formatCurrency(amount);
  }

  formatDate(date: Date | string): string {
    const language = this.settingsService.getLanguage();
    const locale = language === 'en' ? 'en-US' : 'vi-VN';
    return new Date(date).toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Ăn uống': 'danger',
      'Giao thông': 'info',
      'Mua sắm': 'warning',
      'Giải trí': 'primary',
      'Y tế': 'danger',
      'Giáo dục': 'success',
      'Hóa đơn': 'info',
      'Khác': 'primary'
    };
    return colors[category] || 'primary';
  }
}
