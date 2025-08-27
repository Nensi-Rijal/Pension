import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service'; // <-- Add this import!
import { environment } from '../../../../environments/environment';

// Interface for the API response structure
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css']
})
export class ChangePassword {
  changePasswordForm!: FormGroup;
  isSubmitting = false;
  showSuccessMessage = false;
  showErrorMessage = false;
  successMessage = '';
  errorMessage = '';
  showOldPassword = false;
  showNewPassword = false;
  showRetypePassword = false;
private apiUrl = environment.apiUrl; // just the base API URL

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private http: HttpClient,
    private authService: AuthService // <-- Inject AuthService!
  ) {
    this.changePasswordForm = this.fb.group({
      oldPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      retypePassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  private passwordMatchValidator(form: FormGroup) {
    const newPw = form.get('newPassword');
    const rePw = form.get('retypePassword');
    if (newPw && rePw && newPw.value !== rePw.value) {
      rePw.setErrors({ passwordMismatch: true });
    } else {
      if (rePw?.errors?.['passwordMismatch']) {
        delete rePw.errors['passwordMismatch'];
        if (Object.keys(rePw.errors).length === 0) {
          rePw.setErrors(null);
        }
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.showSuccessMessage = false;
    this.showErrorMessage = false;

    // Use AuthService to get token
    const token = this.authService.getToken();
    if (!token) {
      this.isSubmitting = false;
      this.showErrorMessage = true;
      this.errorMessage = 'Authentication token not found. Please log in again.';
      setTimeout(() => {
        this.authService.logout();
      }, 1000);
      return;
    }

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });

    const { oldPassword, newPassword, retypePassword } = this.changePasswordForm.value;
    const payload = {
      currentPassword: oldPassword,
      newPassword,
      confirmPassword: retypePassword
    };

    this.http.post<ApiResponse<any>>(`${this.apiUrl}/auth/change-password`, payload, { headers })
      .subscribe({
        next: (response) => {
          this.isSubmitting = false;
          if (response.success) {
            this.showSuccessMessage = true;
            this.successMessage = response.message || 'Password changed successfully!';
            this.changePasswordForm.reset();
            setTimeout(() => this.router.navigate(['/dashboard']), 2000);
          } else {
            this.showErrorMessage = true;
            this.errorMessage = response.message || 'Failed to change password.';
          }
        },
        error: (err) => {
          this.isSubmitting = false;
          this.showErrorMessage = true;
          if (err.status === 401) {
            this.errorMessage = 'Session expired. Please log in again.';
            setTimeout(() => {
              this.authService.logout();
            }, 2000);
          } else {
            this.errorMessage = err?.error?.message || 'An error occurred while changing password.';
          }
        }
      });
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  isFieldInvalid(field: string): boolean {
    const control = this.changePasswordForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  togglePassword(field: 'old' | 'new' | 'retype'): void {
    switch (field) {
      case 'old': this.showOldPassword = !this.showOldPassword; break;
      case 'new': this.showNewPassword = !this.showNewPassword; break;
      case 'retype': this.showRetypePassword = !this.showRetypePassword; break;
    }
  }

  getPasswordStrength(): number {
    const pw = this.changePasswordForm.get('newPassword')?.value || '';
    let score = 0;
    if (pw.length >= 8) score += 25;
    if (/[a-z]/.test(pw)) score += 25;
    if (/[A-Z]/.test(pw)) score += 25;
    if (/[0-9]/.test(pw)) score += 12.5;
    if (/[^A-Za-z0-9]/.test(pw)) score += 12.5;
    return Math.min(score, 100);
  }

  getPasswordStrengthClass(): string {
    const s = this.getPasswordStrength();
    if (s < 50) return 'strength-weak';
    if (s < 75) return 'strength-medium';
    return 'strength-strong';
  }
}