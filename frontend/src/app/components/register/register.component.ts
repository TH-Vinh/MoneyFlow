import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  template: `
    <div class="auth-container">
      <div class="auth-card fade-in">
        <div class="auth-header">
          <div class="logo">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h1>Tạo tài khoản mới</h1>
          <p class="auth-subtitle">Đăng ký để bắt đầu quản lý chi tiêu</p>
        </div>

        <form (ngSubmit)="onSubmit()" #registerForm="ngForm" class="auth-form">
          <div class="form-group">
            <label for="email">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Email
            </label>
            <input 
              id="email"
              type="email" 
              name="email" 
              [(ngModel)]="email" 
              required 
              email
              placeholder="your@email.com"
              #emailInput="ngModel"
              [class.error]="emailInput.invalid && emailInput.touched"
            />
            <div *ngIf="emailInput.invalid && emailInput.touched" class="error-message">
              Vui lòng nhập email hợp lệ
            </div>
          </div>

          <div class="form-group">
            <label for="password">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Mật khẩu
            </label>
            <input 
              id="password"
              type="password" 
              name="password" 
              [(ngModel)]="password" 
              required 
              minlength="6"
              placeholder="Tối thiểu 6 ký tự"
              #passwordInput="ngModel"
              [class.error]="passwordInput.invalid && passwordInput.touched"
            />
            <div *ngIf="passwordInput.invalid && passwordInput.touched" class="error-message">
              Mật khẩu phải có ít nhất 6 ký tự
            </div>
          </div>

          <div class="form-group">
            <label for="confirmPassword">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Xác nhận mật khẩu
            </label>
            <input 
              id="confirmPassword"
              type="password" 
              name="confirmPassword" 
              [(ngModel)]="confirmPassword" 
              required
              placeholder="Nhập lại mật khẩu"
              #confirmPasswordInput="ngModel"
              [class.error]="password !== confirmPassword && confirmPasswordInput.touched"
            />
            <div *ngIf="password !== confirmPassword && confirmPasswordInput.touched" class="error-message">
              Mật khẩu không khớp
            </div>
          </div>

          <div *ngIf="error" class="alert alert-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {{ error }}
          </div>

          <button 
            type="submit" 
            [disabled]="registerForm.invalid || password !== confirmPassword || loading" 
            class="btn btn-primary btn-block"
          >
            <span *ngIf="!loading">Đăng ký</span>
            <span *ngIf="loading" class="loading-text">
              <span class="spinner-small"></span>
              Đang đăng ký...
            </span>
          </button>

          <div class="auth-footer">
            <p>Đã có tài khoản? 
              <a routerLink="/login" class="auth-link">Đăng nhập</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .auth-card {
      background: white;
      padding: 48px;
      border-radius: 24px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      width: 100%;
      max-width: 440px;
      animation: slideUp 0.4s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .auth-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .logo {
      width: 64px;
      height: 64px;
      margin: 0 auto 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 8px 16px rgba(102, 126, 234, 0.4);
    }

    .auth-header h1 {
      font-size: 28px;
      margin-bottom: 8px;
      color: var(--text-primary);
    }

    .auth-subtitle {
      color: var(--text-secondary);
      font-size: 15px;
    }

    .auth-form {
      margin-top: 32px;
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

    .form-group input.error {
      border-color: var(--danger-color);
    }

    .error-message {
      color: var(--danger-color);
      font-size: 13px;
      margin-top: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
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

    .auth-footer {
      text-align: center;
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid var(--border-color);
    }

    .auth-footer p {
      color: var(--text-secondary);
      font-size: 14px;
    }

    .auth-link {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 600;
      transition: color 0.2s;
    }

    .auth-link:hover {
      color: var(--primary-dark);
      text-decoration: underline;
    }

    .alert {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      margin-bottom: 20px;
    }

    .alert svg {
      flex-shrink: 0;
    }

    @media (max-width: 480px) {
      .auth-card {
        padding: 32px 24px;
      }

      .auth-header h1 {
        font-size: 24px;
      }
    }
  `]
})
export class RegisterComponent {
  email = '';
  password = '';
  confirmPassword = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    // Validate passwords match
    if (this.password !== this.confirmPassword) {
      this.error = 'Mật khẩu không khớp';
      this.loading = false;
      return;
    }

    this.authService.register(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
        this.loading = false;
      },
      error: (err) => {
        console.error('Register error:', err);
        if (err.error) {
          if (err.error.errors && Array.isArray(err.error.errors)) {
            this.error = err.error.errors.join(', ');
          } else {
            this.error = err.error.message || err.error.error || 'Đăng ký thất bại';
          }
        } else {
          this.error = 'Đăng ký thất bại. Vui lòng thử lại.';
        }
        this.loading = false;
      }
    });
  }
}
