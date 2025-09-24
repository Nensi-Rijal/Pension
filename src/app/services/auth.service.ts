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

@Injectable({
  providedIn: 'root'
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

  // ================================================
  // LOGIN / REGISTER / LOGOUT
  // ================================================
  login(credentials: LoginRequest): Observable<LoginResponseData> {
    credentials.deviceFingerprint = this.generateDeviceFingerprint();
    credentials.deviceName = this.getDeviceName();
    credentials.browserInfo = this.getBrowserInfo();

    return this.http.post<LoginResponseData>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        if (response.accessToken) {
          this.storeSession(response);
        }
      })
    );
  }

  verifyOtp(otpData: OtpVerificationRequest): Observable<LoginResponseData> {
    otpData.deviceFingerprint = this.generateDeviceFingerprint();

    return this.http.post<LoginResponseData>(`${this.apiUrl}/otp-verification`, otpData).pipe(
      tap(response => {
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


  // ================================================
  // ROLES (PUBLIC ENDPOINT)
  // ================================================
  getLoggedUserRoles(roleData: LoginUserRoleRequest): Observable<Role[]> {
    // ⚠️ No auth headers → avoid Invalid JWT
    return this.http.post<Role[]>(`${this.apiUrl}/my-roles`, roleData);
  }

  // ================================================
  // SESSION MANAGEMENT
  // ================================================
  private storeSession(data: LoginResponseData): void {
    localStorage.setItem('accessToken', data.accessToken!);
    if (data.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken);
    }
    this.isLoggedInSubject.next(true);
  }

  private restoreSession(): void {
    const token = this.getToken();
    if (token) {
      this.isLoggedInSubject.next(true);
    }
  }

  clearAuthState(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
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

  // ================================================
  // DEVICE FINGERPRINTING (optional, keep it light)
  // ================================================
  private generateDeviceFingerprint(): string {
    const base = [
      navigator.userAgent,
      navigator.language,
      `${screen.width}x${screen.height}`,
      new Date().getTimezoneOffset(),
      navigator.platform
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
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16);
  }


  ////later on

  /**
   * Retrieves the current user data, prioritizing the live BehaviorSubject,
   * then falling back to local storage.
   */
  getCurrentUser(): any {
    // First, try to get the live data
    const stored = this.currentUserSubject.value;
    if (stored) {
      return stored;
    }

    // If no live data, try to get from localStorage as a fallback
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUserSubject.next(user); // Re-hydrate the subject
        return user;
      } catch (e) {
        console.error('Failed to parse stored user data', e);
        return null;
      }
    }

    return null; // No user data available
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getCurrentUserFromBackend(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user/current`, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * Refreshes the current user's data from the backend and updates local storage
   * and the BehaviorSubject.
   */
  refreshCurrentUser(): Observable<any> {
    return this.getCurrentUserFromBackend().pipe(
      tap(response => {
        if (response.success && response.data) {
          localStorage.setItem('currentUser', JSON.stringify(response.data));
          this.currentUserSubject.next(response.data);
        }
      })
    );
  }

}
