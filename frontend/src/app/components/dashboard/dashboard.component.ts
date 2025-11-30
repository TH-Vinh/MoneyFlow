import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../services/expense.service';
import { CurrencyService } from '../../services/currency.service';
import { SettingsService } from '../../services/settings.service';
import { ExpenseStats, MonthlyStats, Expense } from '../../models/expense.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p class="subtitle">Tổng quan chi tiêu của bạn</p>
        </div>
        <button class="btn btn-primary" routerLink="/expenses/new">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Thêm chi tiêu
        </button>
      </div>

      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>

      <div *ngIf="!loading && stats" class="dashboard-content fade-in">
        <!-- Budget Alert Card -->
        <div *ngIf="getCurrentMonthBudget() !== null" class="budget-alert-card card" [class.budget-warning]="getCurrentMonthBudget()! < 0" [class.budget-ok]="getCurrentMonthBudget()! >= 0">
          <div class="budget-alert-content">
            <div class="budget-icon">
              <svg *ngIf="getCurrentMonthBudget()! >= 0" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <svg *ngIf="getCurrentMonthBudget()! < 0" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div class="budget-info">
              <h3 *ngIf="getCurrentMonthBudget()! >= 0">Ngân sách tháng này</h3>
              <h3 *ngIf="getCurrentMonthBudget()! < 0">Cảnh báo vượt ngân sách</h3>
              <div class="budget-details">
                <div class="budget-item">
                  <span class="budget-label">Ngân sách:</span>
                  <span class="budget-value">{{ formatCurrency(getBudgetLimit()) }}</span>
                </div>
                <div class="budget-item">
                  <span class="budget-label">Đã chi tiêu:</span>
                  <span class="budget-value spent">{{ formatCurrency(getCurrentMonthSpent()) }}</span>
                </div>
                <div class="budget-item budget-remaining">
                  <span class="budget-label">Còn lại:</span>
                  <span class="budget-value remaining" [class.negative]="getCurrentMonthBudget()! < 0">
                    {{ formatCurrency(getCurrentMonthBudget()!) }}
                  </span>
                </div>
              </div>
              <div class="budget-progress">
                <div class="budget-progress-bar">
                  <div class="budget-progress-fill" [style.width.%]="getBudgetProgress()"></div>
                </div>
                <span class="budget-progress-text">{{ getBudgetProgress() }}% đã sử dụng</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card stat-primary">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div class="stat-content">
              <p class="stat-label">Tổng chi tiêu</p>
              <p class="stat-value">{{ formatCurrency(stats.total) }}</p>
            </div>
          </div>

          <div class="stat-card stat-info">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div class="stat-content">
              <p class="stat-label">Số giao dịch</p>
              <p class="stat-value">{{ stats.count }}</p>
            </div>
          </div>

          <div class="stat-card stat-success">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="20" x2="12" y2="10"/>
                <line x1="18" y1="20" x2="18" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="16"/>
              </svg>
            </div>
            <div class="stat-content">
              <p class="stat-label">Trung bình</p>
              <p class="stat-value">{{ formatCurrency(stats.average) }}</p>
            </div>
          </div>
        </div>

        <!-- Monthly Statistics -->
        <div class="card monthly-card">
          <div class="card-header">
            <h2>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Thống kê theo tháng
            </h2>
            <div class="year-selector">
              <label>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                Năm:
              </label>
              <select [(ngModel)]="selectedYear" (change)="loadMonthlyStats()">
                <option *ngFor="let year of availableYears" [value]="year">{{ year }}</option>
              </select>
            </div>
          </div>
          <div *ngIf="monthlyLoading" class="loading-container-small">
            <div class="spinner-small"></div>
            <p>Đang tải...</p>
          </div>
          <div *ngIf="!monthlyLoading" class="monthly-content">
            <!-- Always show 12 months chart (January to December) -->
            <div class="monthly-chart" *ngIf="monthlyStats.length === 12">
              <div 
                *ngFor="let month of monthlyStats; trackBy: trackByMonth" 
                class="month-bar-item"
                [class.active]="selectedMonth === month.month"
                [class.has-expenses]="month.count > 0"
                [class.no-expenses]="month.count === 0"
                (click)="selectMonth(month.month)"
                [title]="month.count > 0 ? ('Click để xem ' + month.count + ' chi tiêu trong ' + month.monthName) : ('Không có chi tiêu trong ' + month.monthName)"
              >
                <div class="month-bar-container">
                  <div 
                    class="month-bar" 
                    [style.height.%]="getMonthBarHeight(month.total)"
                    [class.has-data]="month.count > 0"
                    [class.no-data]="month.count === 0"
                  ></div>
                </div>
                <div class="month-label">{{ getMonthShortName(month.month) }}</div>
                <div class="month-amount" [class.zero-amount]="month.total === 0">
                  {{ month.total > 0 ? formatCurrency(month.total) : '0 ₫' }}
                </div>
                <div *ngIf="month.count > 0" class="month-count-badge">{{ month.count }}</div>
              </div>
            </div>
            
            <!-- Show message if not 12 months (should not happen, but just in case) -->
            <div *ngIf="monthlyStats.length > 0 && monthlyStats.length < 12" class="warning-message">
              <p>⚠️ Chỉ hiển thị {{ monthlyStats.length }}/12 tháng. Vui lòng kiểm tra lại dữ liệu.</p>
            </div>
            
            <!-- Selected Month Details -->
            <div *ngIf="selectedMonth" class="selected-month-details">
              <div class="selected-month-header">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {{ getSelectedMonthName() }}
                </h3>
                <button class="btn-close" (click)="deselectMonth()" title="Đóng">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              
              <div *ngIf="monthExpensesLoading" class="loading-container-small">
                <div class="spinner-small"></div>
                <p>Đang tải chi tiêu...</p>
              </div>
              
              <div *ngIf="!monthExpensesLoading && monthExpenses.length === 0" class="empty-month-expenses">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                <p>Không có chi tiêu nào trong tháng này</p>
              </div>
              
              <div *ngIf="!monthExpensesLoading && monthExpenses.length > 0" class="month-expenses-list">
                <div class="month-summary">
                  <div class="summary-item">
                    <span class="summary-label">Tổng chi tiêu:</span>
                    <span class="summary-value">{{ formatCurrency(getSelectedMonthTotal()) }}</span>
                  </div>
                  <div class="summary-item">
                    <span class="summary-label">Số giao dịch:</span>
                    <span class="summary-value">{{ monthExpenses.length }}</span>
                  </div>
                  <div class="summary-item">
                    <span class="summary-label">Trung bình:</span>
                    <span class="summary-value">{{ formatCurrency(getSelectedMonthAverage()) }}</span>
                  </div>
                </div>
                
                <div class="expenses-list">
                  <div *ngFor="let expense of monthExpenses" class="expense-item">
                    <div class="expense-icon-small" [class]="'icon-' + getCategoryColor(expense.category)">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"/>
                      </svg>
                    </div>
                    <div class="expense-details">
                      <div class="expense-description">{{ expense.description }}</div>
                      <div class="expense-meta-small">
                        <span class="category-badge-small" [class]="'badge-' + getCategoryColor(expense.category)">
                          {{ expense.category }}
                        </span>
                        <span class="expense-date-small">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                          </svg>
                          {{ formatDate(expense.date) }}
                        </span>
                      </div>
                    </div>
                    <div class="expense-amount-small">{{ formatCurrency(expense.amount) }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Category Breakdown -->
        <div class="card category-card" *ngIf="stats.byCategory && getCategories().length > 0">
          <div class="card-header">
            <h2>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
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
              Chi tiêu theo danh mục
            </h2>
          </div>
          <div class="category-list">
            <div *ngFor="let category of getCategories(); let i = index" class="category-item fade-in" [style.animation-delay]="i * 0.1 + 's'">
              <div class="category-info">
                <span class="category-badge" [class]="'badge-' + getCategoryColor(category)">
                  {{ category }}
                </span>
                <div class="category-bar">
                  <div class="category-bar-fill" [style.width.%]="getCategoryPercentage(category)"></div>
                </div>
              </div>
              <span class="category-amount">{{ formatCurrency(stats.byCategory[category]) }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <button class="btn btn-primary" routerLink="/expenses/new">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Thêm chi tiêu mới
          </button>
          <button class="btn btn-outline" routerLink="/expenses">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            Xem tất cả chi tiêu
          </button>
        </div>
      </div>

      <div *ngIf="!loading && !stats" class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
        <h3>Chưa có dữ liệu</h3>
        <p>Bắt đầu bằng cách thêm chi tiêu đầu tiên của bạn</p>
        <button class="btn btn-primary" routerLink="/expenses/new">
          Thêm chi tiêu ngay
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .dashboard-header h1 {
      font-size: 36px;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      color: var(--text-secondary);
      font-size: 16px;
    }

    .loading-container {
      text-align: center;
      padding: 60px 20px;
    }

    .loading-container p {
      margin-top: 16px;
      color: var(--text-secondary);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: white;
      border-radius: var(--radius-lg);
      padding: 28px;
      display: flex;
      align-items: center;
      gap: 20px;
      box-shadow: var(--shadow-md);
      transition: all 0.3s ease;
      border-left: 4px solid;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .stat-primary {
      border-left-color: var(--primary-color);
    }

    .stat-info {
      border-left-color: var(--info-color);
    }

    .stat-success {
      border-left-color: var(--success-color);
    }

    .stat-icon {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .stat-primary .stat-icon {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(99, 102, 241, 0.2) 100%);
      color: var(--primary-color);
    }

    .stat-info .stat-icon {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.2) 100%);
      color: var(--info-color);
    }

    .stat-success .stat-icon {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.2) 100%);
      color: var(--success-color);
    }

    .stat-content {
      flex: 1;
    }

    .stat-label {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 8px;
      font-weight: 500;
    }

    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .monthly-card {
      margin-bottom: 32px;
    }

    .category-card {
      margin-bottom: 32px;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--border-color);
      flex-wrap: wrap;
    }

    .year-selector {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .year-selector label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
    }

    .year-selector select {
      padding: 8px 12px;
      border: 2px solid var(--border-color);
      border-radius: var(--radius-md);
      font-size: 14px;
      background: white;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .year-selector select:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .loading-container-small {
      text-align: center;
      padding: 40px 20px;
    }

    .loading-container-small p {
      margin-top: 12px;
      color: var(--text-secondary);
      font-size: 14px;
    }

    .empty-monthly {
      text-align: center;
      padding: 40px 20px;
      color: var(--text-secondary);
    }

    .monthly-content {
      margin-top: 24px;
    }

    .monthly-chart {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      gap: 12px;
      padding: 24px;
      background: var(--light-color);
      border-radius: var(--radius-md);
      margin-bottom: 32px;
      min-height: 200px;
    }

    .month-bar-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      padding: 8px;
      border-radius: var(--radius-md);
      position: relative;
    }

    .month-bar-item:hover {
      background: rgba(99, 102, 241, 0.05);
    }

    .month-bar-item.active {
      background: rgba(99, 102, 241, 0.1);
    }

    .month-bar-item.active .month-label {
      color: var(--primary-color);
      font-weight: 700;
    }

    .month-bar-item.has-expenses {
      opacity: 1;
    }

    .month-bar-item.no-expenses {
      opacity: 0.6;
    }

    .month-bar-item.no-expenses .month-bar {
      cursor: pointer;
    }

    .month-amount.zero-amount {
      color: var(--text-secondary);
      opacity: 0.6;
    }

    .warning-message {
      padding: 16px;
      background: #fef3c7;
      border-left: 4px solid var(--warning-color);
      border-radius: var(--radius-md);
      margin-top: 16px;
    }

    .warning-message p {
      margin: 0;
      color: #92400e;
      font-size: 14px;
    }

    .month-bar-container {
      width: 100%;
      height: 150px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }

    .month-bar {
      width: 100%;
      max-width: 40px;
      background: linear-gradient(180deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      border-radius: 4px 4px 0 0;
      transition: all 0.3s ease;
      min-height: 4px;
      cursor: pointer;
    }

    .month-bar.has-data {
      background: linear-gradient(180deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    }

    .month-bar.no-data {
      background: var(--border-color);
      opacity: 0.5;
    }

    .month-bar:hover {
      opacity: 0.8;
      transform: scaleY(1.05);
    }

    .month-bar-item.active .month-bar {
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
    }

    .month-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
    }

    .month-amount {
      font-size: 11px;
      color: var(--text-secondary);
      text-align: center;
    }

    .month-count-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      background: var(--primary-color);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .month-bar-item {
      position: relative;
    }

    .monthly-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .month-item {
      padding: 20px;
      background: var(--light-color);
      border-radius: var(--radius-md);
      transition: all 0.2s ease;
    }

    .month-item:hover {
      background: #f3f4f6;
      transform: translateX(4px);
    }

    .month-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .month-header h3 {
      font-size: 18px;
      margin: 0;
      color: var(--text-primary);
    }

    .month-count {
      font-size: 13px;
      color: var(--text-secondary);
      background: white;
      padding: 4px 12px;
      border-radius: 12px;
    }

    .month-stats {
      display: flex;
      gap: 24px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }

    .month-stat {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .month-stat .stat-label {
      font-size: 14px;
      color: var(--text-secondary);
    }

    .month-stat .stat-value {
      font-size: 16px;
      font-weight: 700;
      color: var(--danger-color);
    }

    .month-categories {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 16px;
      border-top: 1px solid var(--border-color);
    }

    .month-category {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      background: white;
      border-radius: var(--radius-sm);
    }

    .category-badge-small {
      font-size: 12px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 8px;
    }

    .category-amount-small {
      font-size: 13px;
      font-weight: 600;
      color: var(--danger-color);
    }

    .selected-month-details {
      margin-top: 32px;
      padding: 24px;
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
      border: 2px solid var(--primary-color);
    }

    .selected-month-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--border-color);
    }

    .selected-month-header h3 {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 24px;
      margin: 0;
      color: var(--text-primary);
    }

    .selected-month-header svg {
      color: var(--primary-color);
    }

    .btn-close {
      width: 36px;
      height: 36px;
      border: none;
      background: var(--light-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      color: var(--text-secondary);
    }

    .btn-close:hover {
      background: var(--danger-color);
      color: white;
      transform: rotate(90deg);
    }

    .empty-month-expenses {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-month-expenses svg {
      color: var(--text-secondary);
      opacity: 0.5;
      margin-bottom: 16px;
    }

    .empty-month-expenses p {
      color: var(--text-secondary);
      font-size: 16px;
    }

    .month-summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
      padding: 20px;
      background: var(--light-color);
      border-radius: var(--radius-md);
    }

    .summary-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .summary-label {
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .summary-value {
      font-size: 20px;
      font-weight: 700;
      color: var(--primary-color);
    }

    .expenses-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .expense-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      background: var(--light-color);
      border-radius: var(--radius-md);
      transition: all 0.2s ease;
    }

    .expense-item:hover {
      background: #f3f4f6;
      transform: translateX(4px);
    }

    .expense-icon-small {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .expense-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .expense-description {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .expense-meta-small {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .expense-date-small {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--text-secondary);
      font-size: 12px;
    }

    .expense-amount-small {
      font-size: 18px;
      font-weight: 700;
      color: var(--danger-color);
      min-width: 120px;
      text-align: right;
    }

    @media (max-width: 768px) {
      .monthly-chart {
        gap: 6px;
        padding: 16px;
      }

      .month-bar {
        max-width: 30px;
      }

      .month-label {
        font-size: 10px;
      }

      .month-amount {
        font-size: 9px;
      }

      .expense-item {
        flex-direction: column;
        align-items: flex-start;
      }

      .expense-amount-small {
        text-align: left;
        min-width: auto;
        width: 100%;
      }
    }

    .card-header h2 {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 20px;
      margin: 0;
    }

    .card-header svg {
      color: var(--primary-color);
    }

    .category-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .category-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background: var(--light-color);
      border-radius: var(--radius-md);
      transition: all 0.2s ease;
    }

    .category-item:hover {
      background: #f3f4f6;
      transform: translateX(4px);
    }

    .category-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .category-badge {
      font-size: 14px;
      font-weight: 600;
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      width: fit-content;
    }

    .badge-primary { background: rgba(99, 102, 241, 0.1); color: var(--primary-color); }
    .badge-success { background: rgba(16, 185, 129, 0.1); color: var(--success-color); }
    .badge-danger { background: rgba(239, 68, 68, 0.1); color: var(--danger-color); }
    .badge-warning { background: rgba(245, 158, 11, 0.1); color: var(--warning-color); }
    .badge-info { background: rgba(59, 130, 246, 0.1); color: var(--info-color); }

    .category-bar {
      height: 8px;
      background: var(--border-color);
      border-radius: 4px;
      overflow: hidden;
    }

    .category-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
      border-radius: 4px;
      transition: width 0.5s ease;
    }

    .category-amount {
      font-size: 18px;
      font-weight: 700;
      color: var(--danger-color);
      min-width: 120px;
      text-align: right;
    }

    .quick-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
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
      .dashboard-container {
        padding: 20px;
      }

      .dashboard-header h1 {
        font-size: 28px;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .stat-value {
        font-size: 28px;
      }
    }

    .budget-alert-card {
      margin-bottom: 32px;
      border-left: 4px solid;
      transition: all 0.3s ease;
    }

    .budget-alert-card.budget-ok {
      border-left-color: var(--success-color);
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.1) 100%);
    }

    .budget-alert-card.budget-warning {
      border-left-color: var(--danger-color);
      background: linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, rgba(239, 68, 68, 0.1) 100%);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% {
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      50% {
        box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.3);
      }
    }

    .budget-alert-content {
      display: flex;
      align-items: flex-start;
      gap: 20px;
    }

    .budget-icon {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .budget-ok .budget-icon {
      background: rgba(16, 185, 129, 0.1);
      color: var(--success-color);
    }

    .budget-warning .budget-icon {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger-color);
    }

    .budget-info {
      flex: 1;
    }

    .budget-info h3 {
      font-size: 20px;
      margin-bottom: 16px;
      color: var(--text-primary);
    }

    .budget-details {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 20px;
    }

    .budget-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      background: white;
      border-radius: var(--radius-md);
    }

    .budget-item.budget-remaining {
      background: rgba(255, 255, 255, 0.8);
      border: 2px solid;
    }

    .budget-ok .budget-remaining {
      border-color: var(--success-color);
    }

    .budget-warning .budget-remaining {
      border-color: var(--danger-color);
    }

    .budget-label {
      font-size: 14px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .budget-value {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .budget-value.spent {
      color: var(--danger-color);
    }

    .budget-value.remaining {
      color: var(--success-color);
    }

    .budget-value.remaining.negative {
      color: var(--danger-color);
    }

    .budget-progress {
      margin-top: 16px;
    }

    .budget-progress-bar {
      height: 12px;
      background: var(--border-color);
      border-radius: 6px;
      overflow: hidden;
      margin-bottom: 8px;
    }

    .budget-progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--success-color) 0%, var(--warning-color) 70%, var(--danger-color) 100%);
      border-radius: 6px;
      transition: width 0.5s ease;
    }

    .budget-warning .budget-progress-fill {
      background: var(--danger-color);
    }

    .budget-progress-text {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .budget-alert-content {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .budget-icon {
        width: 56px;
        height: 56px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats: ExpenseStats | null = null;
  monthlyStats: MonthlyStats[] = [];
  monthExpenses: Expense[] = [];
  currentMonthExpenses: Expense[] = [];
  loading = false;
  monthlyLoading = false;
  monthExpensesLoading = false;
  selectedYear = new Date().getFullYear();
  selectedMonth: string | null = null;
  availableYears: number[] = [];

  constructor(
    private expenseService: ExpenseService,
    private currencyService: CurrencyService,
    private settingsService: SettingsService,
    private router: Router
  ) {
    // Generate available years (current year and 2 years before)
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 3; i++) {
      this.availableYears.push(currentYear - i);
    }
  }

  ngOnInit(): void {
    this.loadStats();
    this.loadMonthlyStats();
    this.loadCurrentMonthExpenses();
  }

  loadStats(): void {
    this.loading = true;
    this.expenseService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading stats:', err);
        this.loading = false;
      }
    });
  }

  loadMonthlyStats(): void {
    this.monthlyLoading = true;
    this.expenseService.getMonthlyStats(this.selectedYear).subscribe({
      next: (data) => {
        // Ensure we always have 12 months (January to December)
        this.monthlyStats = this.ensure12Months(data, this.selectedYear);
        this.monthlyLoading = false;
      },
      error: (err) => {
        console.error('Error loading monthly stats:', err);
        // Even on error, show 12 empty months
        this.monthlyStats = this.ensure12Months([], this.selectedYear);
        this.monthlyLoading = false;
      }
    });
  }

  ensure12Months(data: MonthlyStats[], year: number): MonthlyStats[] {
    const months: MonthlyStats[] = [];
    const dataMap = new Map<string, MonthlyStats>();
    
    // Create a map of existing data
    data.forEach(month => {
      dataMap.set(month.month, month);
    });

    // Generate all 12 months
    for (let monthNum = 1; monthNum <= 12; monthNum++) {
      const monthStr = monthNum < 10 ? '0' + monthNum : String(monthNum);
      const monthKey = `${year}-${monthStr}`;
      const date = new Date(year, monthNum - 1, 1);
      const language = this.settingsService.getLanguage();
      const locale = language === 'en' ? 'en-US' : 'vi-VN';
      const monthName = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });

      // Use existing data if available, otherwise create empty month
      if (dataMap.has(monthKey)) {
        months.push(dataMap.get(monthKey)!);
      } else {
        months.push({
          month: monthKey,
          monthName: monthName,
          monthNumber: monthNum,
          total: 0,
          count: 0,
          average: 0,
          byCategory: {}
        });
      }
    }

    return months.sort((a, b) => a.monthNumber - b.monthNumber);
  }

  formatCurrency(amount: number): string {
    return this.currencyService.formatCurrency(amount);
  }

  getCategories(): string[] {
    return this.stats ? Object.keys(this.stats.byCategory) : [];
  }

  getCategoryPercentage(category: string): number {
    if (!this.stats || this.stats.total === 0) return 0;
    return (this.stats.byCategory[category] / this.stats.total) * 100;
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
      'Khác': 'secondary'
    };
    return colors[category] || 'primary';
  }

  getMonthBarHeight(amount: number): number {
    if (this.monthlyStats.length === 0) return 4;
    const maxAmount = Math.max(...this.monthlyStats.map(m => m.total));
    if (maxAmount === 0) return 4; // Show minimum height for months with no data
    const percentage = (amount / maxAmount) * 100;
    return Math.max(percentage, 4); // Minimum 4% height for visibility
  }

  getMonthShortName(monthKey: string): string {
    const [year, month] = monthKey.split('-');
    const monthNum = parseInt(month);
    const language = this.settingsService.getLanguage();
    const date = new Date(parseInt(year), monthNum - 1, 1);
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'vi-VN', { month: 'short' });
  }

  getMonthCategories(month: MonthlyStats): string[] {
    return Object.keys(month.byCategory);
  }

  selectMonth(monthKey: string): void {
    if (this.selectedMonth === monthKey) {
      this.deselectMonth();
      return;
    }
    
    this.selectedMonth = monthKey;
    this.loadMonthExpenses(monthKey);
  }

  deselectMonth(): void {
    this.selectedMonth = null;
    this.monthExpenses = [];
  }

  loadMonthExpenses(monthKey: string): void {
    this.monthExpensesLoading = true;
    const [year, month] = monthKey.split('-');
    const yearNum = parseInt(year);
    const monthNum = parseInt(month);
    
    // Create dates in local timezone (not UTC)
    const startDate = new Date(yearNum, monthNum - 1, 1, 0, 0, 0, 0);
    const endDate = new Date(yearNum, monthNum, 0, 23, 59, 59, 999);
    
    // Format dates as YYYY-MM-DD in local timezone
    const formatDate = (date: Date): string => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };
    
    const startDateStr = formatDate(startDate);
    const endDateStr = formatDate(endDate);
    
    console.log('Loading expenses for month:', monthKey, 'from', startDateStr, 'to', endDateStr);
    
    this.expenseService.getExpenses({
      startDate: startDateStr,
      endDate: endDateStr
    }).subscribe({
      next: (expenses) => {
        console.log('Loaded expenses:', expenses.length, expenses);
        this.monthExpenses = expenses.sort((a, b) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        this.monthExpensesLoading = false;
      },
      error: (err) => {
        console.error('Error loading month expenses:', err);
        this.monthExpensesLoading = false;
        this.monthExpenses = [];
      }
    });
  }

  getSelectedMonthName(): string {
    if (!this.selectedMonth) return '';
    const month = this.monthlyStats.find(m => m.month === this.selectedMonth);
    return month ? month.monthName : '';
  }

  getSelectedMonthTotal(): number {
    return this.monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }

  getSelectedMonthAverage(): number {
    if (this.monthExpenses.length === 0) return 0;
    return this.getSelectedMonthTotal() / this.monthExpenses.length;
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

  trackByMonth(index: number, month: MonthlyStats): string {
    return month.month;
  }

  loadCurrentMonthExpenses(): void {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    const startDate = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);
    
    const formatDate = (date: Date): string => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };
    
    this.expenseService.getExpenses({
      startDate: formatDate(startDate),
      endDate: formatDate(endDate)
    }).subscribe({
      next: (expenses) => {
        this.currentMonthExpenses = expenses;
      },
      error: (err) => {
        console.error('Error loading current month expenses:', err);
        this.currentMonthExpenses = [];
      }
    });
  }

  getBudgetLimit(): number {
    return this.settingsService.getSettings().budgetLimit || 0;
  }

  getCurrentMonthSpent(): number {
    return this.currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }

  getCurrentMonthBudget(): number | null {
    const budgetLimit = this.getBudgetLimit();
    if (budgetLimit === 0) return null; // No budget set
    return budgetLimit - this.getCurrentMonthSpent();
  }

  getBudgetProgress(): number {
    const budgetLimit = this.getBudgetLimit();
    if (budgetLimit === 0) return 0;
    const spent = this.getCurrentMonthSpent();
    const progress = (spent / budgetLimit) * 100;
    return Math.min(Math.max(progress, 0), 100); // Clamp between 0 and 100
  }
}
