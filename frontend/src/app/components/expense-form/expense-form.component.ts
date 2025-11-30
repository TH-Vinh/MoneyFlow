import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-form',
  template: `
    <div class="container">
      <div class="page-header">
        <div>
          <h1>{{ isEditMode ? 'Sửa chi tiêu' : 'Thêm chi tiêu mới' }}</h1>
          <p class="subtitle">{{ isEditMode ? 'Cập nhật thông tin chi tiêu' : 'Ghi lại khoản chi tiêu của bạn' }}</p>
        </div>
        <button class="btn btn-secondary" (click)="cancel()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
          Hủy
        </button>
      </div>
      
      <div class="card form-card">
        <form (ngSubmit)="onSubmit()" #expenseForm="ngForm">
          <div class="form-group">
            <label for="amount">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              Số tiền *
            </label>
            <input 
              id="amount"
              type="number" 
              name="amount" 
              [(ngModel)]="expense.amount" 
              required 
              min="0"
              step="1000"
              placeholder="0"
              #amountInput="ngModel"
              [class.error]="amountInput.invalid && amountInput.touched"
            />
            <div *ngIf="amountInput.invalid && amountInput.touched" class="error-message">
              Số tiền là bắt buộc và phải lớn hơn 0
            </div>
          </div>

          <div class="form-group">
            <label for="description">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              Mô tả *
            </label>
            <input 
              id="description"
              type="text" 
              name="description" 
              [(ngModel)]="expense.description" 
              required
              placeholder="Nhập mô tả chi tiêu"
              #descriptionInput="ngModel"
              [class.error]="descriptionInput.invalid && descriptionInput.touched"
            />
            <div *ngIf="descriptionInput.invalid && descriptionInput.touched" class="error-message">
              Mô tả là bắt buộc
            </div>
          </div>

          <div class="form-group">
            <label for="category">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="2" x2="12" y2="6"/>
                <line x1="12" y1="18" x2="12" y2="22"/>
                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                <line x1="2" y1="12" x2="6" y2="12"/>
                <line x1="18" y1="12" x2="22" y2="12"/>
                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
              </svg>
              Danh mục *
            </label>
            <select 
              id="category"
              name="category" 
              [(ngModel)]="expense.category" 
              required
              #categoryInput="ngModel"
              [class.error]="categoryInput.invalid && categoryInput.touched"
            >
              <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
            </select>
          </div>

          <div class="form-group">
            <label for="date">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Ngày
            </label>
            <input 
              id="date"
              type="date" 
              name="date" 
              [ngModel]="getDateString(expense.date)"
              (ngModelChange)="onDateChange($event)"
            />
          </div>

          <div *ngIf="error" class="alert alert-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {{ error }}
          </div>

          <div class="form-actions">
            <button type="submit" [disabled]="expenseForm.invalid || loading" class="btn btn-primary">
              <span *ngIf="!loading">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {{ isEditMode ? 'Cập nhật' : 'Thêm mới' }}
              </span>
              <span *ngIf="loading" class="loading-text">
                <span class="spinner-small"></span>
                Đang lưu...
              </span>
            </button>
            <button type="button" (click)="cancel()" class="btn btn-secondary">
              Hủy
            </button>
          </div>
        </form>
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

    .form-card {
      max-width: 600px;
      margin: 0 auto;
    }

    .form-group label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .form-group label svg {
      color: var(--text-secondary);
    }

    .error-message {
      color: var(--danger-color);
      font-size: 13px;
      margin-top: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid var(--border-color);
    }

    .form-actions .btn {
      flex: 1;
    }

    .loading-text {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class ExpenseFormComponent implements OnInit {
  expense: Partial<Expense> = {
    amount: 0,
    description: '',
    category: 'Khác',
    date: new Date()
  };
  isEditMode = false;
  loading = false;
  error = '';
  categories = ['Ăn uống', 'Giao thông', 'Mua sắm', 'Giải trí', 'Y tế', 'Giáo dục', 'Hóa đơn', 'Khác'];

  constructor(
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.loadExpense(id);
    }
  }

  loadExpense(id: string): void {
    this.loading = true;
    this.expenseService.getExpense(id).subscribe({
      next: (data) => {
        this.expense = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading expense:', err);
        this.error = 'Không thể tải chi tiêu';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    if (this.isEditMode) {
      this.expenseService.updateExpense(this.expense._id!, this.expense).subscribe({
        next: () => {
          this.router.navigate(['/expenses']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Cập nhật thất bại';
          this.loading = false;
        }
      });
    } else {
      this.expenseService.createExpense(this.expense).subscribe({
        next: () => {
          this.router.navigate(['/expenses']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Thêm mới thất bại';
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/expenses']);
  }

  getDateString(date: Date | string | undefined): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  onDateChange(value: string): void {
    this.expense.date = value ? new Date(value) : new Date();
  }
}
