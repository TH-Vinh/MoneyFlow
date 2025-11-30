import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { SettingsService } from '../../services/settings.service';
import { UserProfile } from '../../models/user.model';

@Component({
  selector: 'app-profile',
  template: `
    <div class="container">
      <div class="page-header">
        <div>
          <h1>Hồ sơ của tôi</h1>
          <p class="subtitle">Quản lý thông tin cá nhân và cài đặt</p>
        </div>
      </div>

      <div class="profile-grid">
        <div class="card profile-card">
          <div class="card-header">
            <h2>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              Thông tin cá nhân
            </h2>
          </div>
          <form (ngSubmit)="updateProfile()" #profileForm="ngForm">
            <div class="form-group">
              <label for="fullName">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Họ và tên
              </label>
              <input 
                id="fullName"
                type="text" 
                name="fullName" 
                [(ngModel)]="profile.fullName"
                placeholder="Nhập họ và tên"
              />
            </div>
            <div class="form-group">
              <label for="phone">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Số điện thoại
              </label>
              <input 
                id="phone"
                type="tel" 
                name="phone" 
                [(ngModel)]="profile.phone"
                placeholder="0123456789"
              />
            </div>
            <div class="form-group">
              <label for="address">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Địa chỉ
              </label>
              <textarea 
                id="address"
                name="address" 
                [(ngModel)]="profile.address"
                rows="3"
                placeholder="Nhập địa chỉ"
              ></textarea>
            </div>
            <div *ngIf="profileError" class="alert alert-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ profileError }}
            </div>
            <button type="submit" [disabled]="profileLoading" class="btn btn-primary btn-block">
              <span *ngIf="!profileLoading">Cập nhật hồ sơ</span>
              <span *ngIf="profileLoading" class="loading-text">
                <span class="spinner-small"></span>
                Đang lưu...
              </span>
            </button>
          </form>
        </div>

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

    .profile-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 24px;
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

    @media (max-width: 768px) {
      .profile-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  profile: Partial<UserProfile> = {
    fullName: '',
    phone: '',
    address: ''
  };
  settings: any = {
    currency: 'VND',
    language: 'vi',
    budgetLimit: 0
  };
  profileLoading = false;
  settingsLoading = false;
  profileError = '';
  settingsError = '';

  constructor(
    private userService: UserService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadSettings();
  }

  loadProfile(): void {
    this.userService.getProfile().subscribe({
      next: (data) => {
        this.profile = data;
      },
      error: (err) => {
        console.error('Error loading profile:', err);
      }
    });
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

  updateProfile(): void {
    this.profileError = '';
    this.profileLoading = true;

    this.userService.updateProfile(this.profile).subscribe({
      next: () => {
        this.profileLoading = false;
        // Show success message
        const message = document.createElement('div');
        message.className = 'alert alert-success';
        message.style.position = 'fixed';
        message.style.top = '20px';
        message.style.right = '20px';
        message.style.zIndex = '9999';
        message.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg> Cập nhật hồ sơ thành công';
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 3000);
      },
      error: (err) => {
        this.profileError = err.error?.message || 'Cập nhật thất bại';
        this.profileLoading = false;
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
