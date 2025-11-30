import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

const AUTH_API = 'http://localhost:3001/api/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'moneyflow_token';
  private userIdKey = 'moneyflow_userId';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  register(email: string, password: string): Observable<any> {
    return this.http.post(`${AUTH_API}/register`, { email, password }).pipe(
      tap((response: any) => {
        if (response.token) {
          this.setToken(response.token);
          this.setUserId(response.userId);
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${AUTH_API}/login`, { email, password }).pipe(
      tap((response: any) => {
        if (response.token) {
          this.setToken(response.token);
          this.setUserId(response.userId);
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userIdKey);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUserId(): string | null {
    return localStorage.getItem(this.userIdKey);
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private setUserId(userId: string): void {
    localStorage.setItem(this.userIdKey, userId);
  }

  verifyToken(): Observable<any> {
    return this.http.post(`${AUTH_API}/verify`, {});
  }
}

