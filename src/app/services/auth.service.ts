import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

interface LoginRequest {
  username: string;
  password: string;
  rememberMe?: boolean;
  deviceFingerprint?: string;
  deviceName?: string;
  browserInfo?: string;
  ipAddress?: string;
}

interface LoginUserRoleRequest {
  username: string;
  password: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface LoginResponseData {
  accessToken?: string;
  refreshToken?: string;
  tokenType?: string;
  expiresIn?: number;
  user?: any;
  requiresOtp?: boolean;
  otpMessage?: string;
  isNewDevice?: boolean;
}

interface RoleResponseData{
  id: number;
  roleNameEng: string;
  roleNameNep: string;
}

interface OtpVerificationRequest {
  otpCode: string;
  username: string;
  deviceFingerprint?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // On startup, check for existing tokens and user data in local storage
    const token = this.getToken();
    const user = localStorage.getItem('currentUser');
    
    if (token && user) {
      try {
        const parsedUser = JSON.parse(user);
        this.currentUserSubject.next(parsedUser);
        this.isLoggedInSubject.next(true);
      } catch (e) {
        console.error("Failed to parse stored user data, logging out.", e);
        this.handleLogout(); // Clear corrupt data
      }
    }
  }

  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponseData>> {
    // Generate and attach device-specific information for security
    credentials.deviceFingerprint = this.generateDeviceFingerprint();
    credentials.deviceName = this.getDeviceName();
    credentials.browserInfo = this.getBrowserInfo();

    return this.http.post<ApiResponse<LoginResponseData>>(`${this.apiUrl}/login`, credentials, {
      withCredentials: true // Important for session handling
    }).pipe(
      tap(response => {
        // If login is successful and an access token is provided, handle it
        if (response.success && response.data.accessToken) {
          this.handleSuccessfulLogin(response.data);
        }
      })
    );
  }

  verifyOtp(otpData: OtpVerificationRequest): Observable<ApiResponse<LoginResponseData>> {
    otpData.deviceFingerprint = this.generateDeviceFingerprint();
    
    return this.http.post<ApiResponse<LoginResponseData>>(`${this.apiUrl}/verify-otp`, otpData, {
      withCredentials: true
    }).pipe(
      tap(response => {
        if (response.success && response.data.accessToken) {
          this.handleSuccessfulLogin(response.data);
        }
      })
    );
  }

  register(registrationData: any): Observable<any> {
    registrationData.deviceFingerprint = this.generateDeviceFingerprint();
    registrationData.deviceName = this.getDeviceName();
    registrationData.browserInfo = this.getBrowserInfo();

    return this.http.post<any>(`${this.apiUrl}/register`, registrationData, {
      withCredentials: true
    });
  }

  private handleSuccessfulLogin(data: LoginResponseData): void {
    // Store tokens and user data in local storage
    localStorage.setItem('accessToken', data.accessToken!);
    localStorage.setItem('refreshToken', data.refreshToken!);
    localStorage.setItem('currentUser', JSON.stringify(data.user));
    
    // Update BehaviorSubjects to notify subscribers
    this.currentUserSubject.next(data.user);
    this.isLoggedInSubject.next(true);
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}, {
      withCredentials: true
    }).pipe(
      tap(() => {
        this.handleLogout();
      })
    );
  }

  private handleLogout(): void {
    // Clear all session-related data
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('currentUser');
    
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    
    // Redirect to login page
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }
  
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

  /**
   * Calls the backend to get the latest user details using the current auth token.
   */
  getCurrentUserFromBackend(): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/user/current`, {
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

  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch (e) {
      return true; // If token is malformed, treat as expired
    }
  }

  // ===================================================================
  // DEVICE FINGERPRINTING
  // ===================================================================

  private generateDeviceFingerprint(): string {
    const baseComponents = [
      navigator.userAgent.substring(0, 100),
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      navigator.platform,
      this.getBrowserName() + '-' + this.getBrowserVersion()
    ];
    return this.simpleHash(baseComponents.join('|'));
  }

  private getBrowserName(): string {
    const ua = navigator.userAgent;
    if (ua.includes('Chrome') && !ua.includes('Edge')) return 'Chrome';
    if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Edge')) return 'Edge';
    return 'Unknown';
  }

  private getBrowserVersion(): string {
    const ua = navigator.userAgent;
    let version = 'unknown';
    
    if (ua.includes('Chrome') && !ua.includes('Edge')) {
      version = ua.match(/Chrome\/(\d+)/)?.[1] || 'unknown';
    } else if (ua.includes('Safari') && !ua.includes('Chrome')) {
      version = ua.match(/Safari\/(\d+)/)?.[1] || 'unknown';
    } else if (ua.includes('Firefox')) {
      version = ua.match(/Firefox\/(\d+)/)?.[1] || 'unknown';
    }
    
    return version;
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
    return this.getBrowserName();
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0').substring(0, 32);
  }

 getloggeduserRoles(roleData: LoginUserRoleRequest): Observable<ApiResponse<RoleResponseData>> {
  return this.http.post<ApiResponse<RoleResponseData>>(
    `${this.apiUrl}/my-roles`,
    roleData 
  );
}

}