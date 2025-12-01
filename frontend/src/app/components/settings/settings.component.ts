import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  template: `
    <div class="container">
      <div class="page-header">
        <div>
          <h1>Cài đặt</h1>
          <p class="subtitle">Tùy chỉnh tiền tệ, ngôn ngữ và ngân sách</p>
        </div>
      </div>

      <div class="settings-layout">
        <div class="card settings-card">
          <div class="card-header">
            <h2>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m15.5-4.5l-4.24 4.24M8.74 15.24L4.5 19.5m15-7.5l-4.24-4.24M8.74 8.76L4.5 4.5"/>
              </svg>
              Cài đặt
            </h2>
          </div>
          <form (ngSubmit)="updateSettings()" #settingsForm="ngForm">
            <div class="form-group">
              <label for="currency">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Tiền tệ
              </label>
              <select id="currency" name="currency" [(ngModel)]="settings.currency">
                <option value="VND">VND (₫)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="language">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                Ngôn ngữ
              </label>
              <select id="language" name="language" [(ngModel)]="settings.language">
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>
            </div>
            <div class="form-group">
              <label for="budgetLimit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Ngân sách hàng tháng
              </label>
              <input 
                id="budgetLimit"
                type="number" 
                name="budgetLimit" 
                [(ngModel)]="settings.budgetLimit"
                min="0"
                step="100000"
                placeholder="0"
              />
            </div>
            <div *ngIf="settingsError" class="alert alert-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ settingsError }}
            </div>
            <button type="submit" [disabled]="settingsLoading" class="btn btn-primary btn-block">
              <span *ngIf="!settingsLoading">Lưu cài đặt</span>
              <span *ngIf="settingsLoading" class="loading-text">
                <span class="spinner-small"></span>
                Đang lưu...
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 32px;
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

    .settings-layout {
      display: flex;
      flex-direction: column;
      gap: 24px;
      max-width: 800px;
      margin: 0 auto;
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--border-color);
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

    .form-group label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .form-group label svg {
      color: var(--text-secondary);
    }

    .btn-block {
      width: 100%;
      margin-top: 8px;
    }

    .loading-text {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
  `]
})
export class SettingsComponent implements OnInit {
  settings: any = {
    currency: 'VND',
    language: 'vi',
    budgetLimit: 0
  };
  settingsLoading = false;
  settingsError = '';

  constructor(
    private userService: UserService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    // Load from settings service (localStorage)
    const appSettings = this.settingsService.getSettings();
    this.settings = {
      currency: appSettings.currency,
      language: appSettings.language,
      budgetLimit: appSettings.budgetLimit
    };
    
    // Also try to load from backend if available
    this.userService.getSettings().subscribe({
      next: (data) => {
        if (data && data.currency) {
          this.settings = { ...this.settings, ...data };
          // Sync with settings service
          this.settingsService.updateSettings({
            currency: data.currency,
            language: data.language,
            budgetLimit: data.budgetLimit || 0
          });
        }
      },
      error: (err) => {
        // Use local settings if backend fails
        console.log('Using local settings');
      }
    });
  }

  updateSettings(): void {
    this.settingsError = '';
    this.settingsLoading = true;

    // Update local settings service first
    const currentLanguage = this.settingsService.getLanguage();
    this.settingsService.updateSettings({
      currency: this.settings.currency,
      language: this.settings.language,
      budgetLimit: this.settings.budgetLimit || 0
    });

    // If language changed, reload page to apply changes
    if (this.settings.language !== currentLanguage) {
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      return;
    }

    // Try to save to backend
    this.userService.updateSettings(this.settings).subscribe({
      next: () => {
        this.settingsLoading = false;
        // Show success message
        const message = document.createElement('div');
        message.className = 'alert alert-success';
        message.style.position = 'fixed';
        message.style.top = '20px';
        message.style.right = '20px';
        message.style.zIndex = '9999';
        message.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg> Cập nhật cài đặt thành công';
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 3000);
      },
      error: (err) => {
        // Settings saved locally, so show success anyway
        this.settingsLoading = false;
        const message = document.createElement('div');
        message.className = 'alert alert-success';
        message.style.position = 'fixed';
        message.style.top = '20px';
        message.style.right = '20px';
        message.style.zIndex = '9999';
        message.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg> Cập nhật cài đặt thành công';
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 3000);
      }
    });
  }
}

