import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

@Injectable({
  providedIn: 'root'
})
export class PasswordService {
  private readonly apiUrl = '/api/auth';

  constructor(private http: HttpClient) {}

  changePassword(request: ChangePasswordRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiUrl}/change-password`, request);
  }

  validatePasswordStrength(password: string): {
    isValid: boolean;
    score: number;
    requirements: {
      minLength: boolean;
      hasLowerCase: boolean;
      hasUpperCase: boolean;
      hasNumbers: boolean;
      hasSpecialChars: boolean;
    };
  } {
    const requirements = {
      minLength: password.length >= 8,
      hasLowerCase: /[a-z]/.test(password),
      hasUpperCase: /[A-Z]/.test(password),
      hasNumbers: /[0-9]/.test(password),
      hasSpecialChars: /[^A-Za-z0-9]/.test(password)
    };

    const score = Object.values(requirements).filter(Boolean).length * 20;
    const isValid = Object.values(requirements).every(Boolean);

    return {
      isValid,
      score: Math.min(score, 100),
      requirements
    };
  }
}
