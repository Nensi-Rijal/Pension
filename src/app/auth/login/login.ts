import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../services/interfaces';
import { debounce, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgSelectModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  otpForm!: FormGroup;

  roles: Role[] = [];
  error: string | null = null;

  isLoading = false;
  showOtpModal = false;
  showPassword = false;

  loginError = '';
  otpError = '';
  otpMessage = '';
  isNewDevice = false;

  public readonly currentYear = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.loginForm.get('roleId')?.disable();
    this.loginForm.valueChanges.pipe(debounceTime(600),
  distinctUntilChanged()).subscribe(values => {
    if(values.username && values.password){
      this.getRoles({username: values.username, password: values.password});
    }
  });
  }

  private initializeForms(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      roleId: [null, Validators.required],
    });

    this.otpForm = this.fb.group({
      otpCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      username: [''],
      roleId: [null],
    });
  }

  // -------------------------------------------------------------------
  // LOGIN
  // -------------------------------------------------------------------
  onLogin(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.isLoading = true;
    this.loginError = '';
    this.error = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.newDevice) {
          this.showOtpModal = true;
          this.otpMessage = 'OTP has been sent for verification';
          this.isNewDevice = true;
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.loginError =
          error.error?.message || 'Login failed. Please try again.';
      },
    });
  }

  // -------------------------------------------------------------------
  // OTP VERIFICATION
  // -------------------------------------------------------------------
  onVerifyOtp(): void {
    if (this.otpForm.invalid) {
      this.markFormGroupTouched(this.otpForm);
      return;
    }

    this.isLoading = true;
    this.otpError = '';

    const otpData = {
      otpCode: this.otpForm.value.otpCode,
      username: this.loginForm.value.username,
      roleId: this.loginForm.value.roleId,
    };

    this.authService.verifyOtp(otpData).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (!response.newDevice) {
          this.showOtpModal = false;
          this.router.navigate(['/dashboard']);
        } else {
          this.otpError = 'OTP verification failed';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.otpError =
          error.error?.message || 'OTP verification failed. Please try again.';
      },
    });
  }

  closeOtpModal(): void {
    this.showOtpModal = false;
    this.otpForm.reset();
    this.otpError = '';
  }

  resendOtp(): void {
    this.onLogin(); // Re-triggers login, which re-sends OTP
  }

  // -------------------------------------------------------------------
  // ROLE HANDLING
  // -------------------------------------------------------------------
  onFieldEntered(): void {
    const { username, password } = this.loginForm.value;
    if (username && password) {
      this.getRoles({ username, password });
    }
  }

  private getRoles(roleData: { username: string; password: string }): void {
    this.authService.getLoggedUserRoles(roleData).subscribe({
      next: (roles) => {
        this.roles = roles
        if (roles.length > 0) {
        this.loginForm.get('roleId')?.enable();
      }
    },
      error: () => (this.error = 'Failed to fetch roles'),
    });
  }

  // -------------------------------------------------------------------
  // HELPERS
  // -------------------------------------------------------------------
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      formGroup.get(key)?.markAsTouched();
    });
  }

  // Form getters for template
  get username() {
    return this.loginForm.get('username');
  }
  get password() {
    return this.loginForm.get('password');
  }
  get otpCode() {
    return this.otpForm.get('otpCode');
  }
}
