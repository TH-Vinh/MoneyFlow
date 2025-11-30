import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserProfile } from '../models/user.model';

const USER_API = 'http://localhost:3003/api/users';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  getProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${USER_API}/profile`);
  }

  updateProfile(profile: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${USER_API}/profile`, profile);
  }

  getSettings(): Observable<any> {
    return this.http.get(`${USER_API}/settings`);
  }

  updateSettings(settings: any): Observable<any> {
    return this.http.put(`${USER_API}/settings`, settings);
  }
}

