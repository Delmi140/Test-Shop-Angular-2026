
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';


export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  customerId: string;
  firstName: string;
  lastName: string;
  email: string;
  role?: 'customer' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  userId?: string;
  user?: AuthUser;
}

export interface CustomerProfile {
  id: string;
  customerId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();

  private apiUrl = 'http://localhost/my-good-shop-angular-api/api/auth';

  constructor(private http: HttpClient) {}

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register.php`,
      data
    );
  }

  login(data: LoginData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login.php`,
      data,
      { withCredentials: true }
    ).pipe(
      tap(response => {
        if (response.success && response.user) {
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  checkSession(): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(
      `${this.apiUrl}/check-session.php`,
      { withCredentials: true }
    ).pipe(
      tap(response => {
        if (response.success && response.user) {
          this.currentUserSubject.next(response.user);
        } else {
          this.currentUserSubject.next(null);
        }
      })
    );
  }

  getProfile(): Observable<AuthResponse & { user?: CustomerProfile }> {
    return this.http.get<AuthResponse & { user?: CustomerProfile }>(
      `${this.apiUrl}/profile.php`,
      { withCredentials: true }
    );
  }

  updateProfile(profile: CustomerProfile): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/update-profile.php`,
      profile,
      { withCredentials: true }
    );
  }

  changePassword(data: ChangePasswordData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/change-password.php`,
      data,
      { withCredentials: true }
    );
  }

  logout(): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/logout.php`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.currentUserSubject.next(null);
        }
      })
    );
  }

  verifyEmail(token: string): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(
      `${this.apiUrl}/verify-email.php`,
      {
        params: { token }
      }
    );
  }


  requestPasswordReset(email: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/forgot-password.php`,
      { email }
    );
  }

  resetPassword(data: {
    token: string;
    newPassword: string;
    confirmPassword: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/reset-password.php`,
      data
    );
  }


}
