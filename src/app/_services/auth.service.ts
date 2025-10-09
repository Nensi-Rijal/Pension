import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import {
  LoginRequest,
  LoginResponseData,
  LoginUserRoleRequest,
  OtpVerificationRequest,
  Role,
} from './interfaces';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.restoreSession();
  }

  login(credentials: LoginRequest): Observable<LoginResponseData> {
    credentials.deviceFingerprint = this.generateDeviceFingerprint();
    credentials.deviceName = this.getDeviceName();
    credentials.browserInfo = this.getBrowserInfo();

    return this.http
      .post<LoginResponseData>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap((response) => {
          if (response.accessToken) {
            this.storeSession(response);
          }
        })
      );
  }

  verifyOtp(otpData: OtpVerificationRequest): Observable<LoginResponseData> {
    otpData.deviceFingerprint = this.generateDeviceFingerprint();

    return this.http
      .post<LoginResponseData>(`${this.apiUrl}/otp-verification`, otpData)
      .pipe(
        tap((response) => {
          if (response.accessToken) {
            this.storeSession(response);
          }
        })
      );
  }

  register(registrationData: any): Observable<any> {
    registrationData.deviceFingerprint = this.generateDeviceFingerprint();
    registrationData.deviceName = this.getDeviceName();
    registrationData.browserInfo = this.getBrowserInfo();

    return this.http.post<any>(`${this.apiUrl}/register`, registrationData);
  }

  logout(): void {
    this.clearAuthState();
    this.router.navigate(['/login']);
  }

  getLoggedUserRoles(roleData: LoginUserRoleRequest): Observable<Role[]> {
    return this.http.post<Role[]>(`${this.apiUrl}/my-roles`, roleData);
  }

  private storeSession(data: LoginResponseData): void {
    sessionStorage.setItem('accessToken', data.accessToken!);
    if (data.refreshToken) {
      sessionStorage.setItem('refreshToken', data.refreshToken);
    }
    this.isLoggedInSubject.next(true);

    const parsedPayload: any = jwtDecode(data.accessToken!);
    // console.log(parsedPayload);

    sessionStorage.setItem('USERNAME', parsedPayload.sub);
    sessionStorage.setItem('USER_ID', parsedPayload.userId);
    sessionStorage.setItem('USER_ROLE', parsedPayload.role);
  }

  private restoreSession(): void {
    const token = this.getToken();
    if (token) {
      this.isLoggedInSubject.next(true);
    }
  }

  clearAuthState(): void {
    // localStorage.removeItem('accessToken');
    // localStorage.removeItem('refreshToken');
    // localStorage.removeItem('currentUser');
    sessionStorage.clear();
    // this.currentUserSubject.next(null);
    // this.isLoggedInSubject.next(false);
  }

  getToken(): string | null {
    return sessionStorage.getItem('accessToken');
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }

  private generateDeviceFingerprint(): string {
    const base = [
      navigator.userAgent,
      navigator.language,
      `${screen.width}x${screen.height}`,
      new Date().getTimezoneOffset(),
      navigator.platform,
    ].join('|');
    return this.simpleHash(base);
  }

  private getDeviceName(): string {
    const ua = navigator.userAgent;
    if (ua.includes('Windows')) return 'Windows PC';
    if (ua.includes('Mac')) return 'Mac';
    if (ua.includes('Linux')) return 'Linux PC';
    if (ua.includes('Android')) return 'Android Device';
    if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS Device';
    return 'Unknown Device';
  }

  private getBrowserInfo(): string {
    const ua = navigator.userAgent;
    if (ua.includes('Chrome') && !ua.includes('Edge')) return 'Chrome';
    if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Edge')) return 'Edge';
    return 'Unknown';
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16);
  }

  ////later on
  getCurrentUser(): any {
    const stored = this.currentUserSubject.value;
    if (stored) {
      return stored;
    }

    const userJson = sessionStorage.getItem('currentUser');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUserSubject.next(user);
        return user;
      } catch (e) {
        console.error('Failed to parse stored user data', e);
        return null;
      }
    }

    return null;
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }

  getCurrentUserFromBackend(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user/current`, {
      headers: this.getAuthHeaders(),
    });
  }

  refreshCurrentUser(): Observable<any> {
    return this.getCurrentUserFromBackend().pipe(
      tap((response) => {
        if (response.success && response.data) {
          sessionStorage.setItem('currentUser', JSON.stringify(response.data));
          this.currentUserSubject.next(response.data);
        }
      })
    );
  }
}
