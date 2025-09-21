import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  // FIX: Cleaned up imports. NgIf and NgClass are removed.
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  otpForm!: FormGroup;

  isLoading = false;
  showOtpModal = false;
  showPassword = false;
  loginError = '';
  otpError = '';
  otpMessage = '';
  isNewDevice = false;
  pendingUsername = '';

  roles: any;

  selectedRole: any = null;
  // FIX: Added a property for the current year.
  public readonly currentYear: number;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // FIX: Initialize the currentYear property in the constructor.
    this.currentYear = new Date().getFullYear();
  }

  ngOnInit(): void {
    this.initializeForms();

    // REMOVE this auto-redirect subscription:
    // this.authService.isLoggedIn$.subscribe(isLoggedIn => {
    //   if (isLoggedIn) {
    //     this.router.navigate(['/dashboard']);
    //   }
    // });
  }

  private initializeForms(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
      roleId: [0, Validators.required],
    });

    this.otpForm = this.formBuilder.group({
      otpCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.isLoading = true;
    this.loginError = '';

    const loginData = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password,
      rememberMe: this.loginForm.value.rememberMe,
      roleId: Number(this.selectedRole),
    };
    console.log(this.selectedRole);

    this.authService.login(loginData).subscribe({
      next: (response) => {
        this.isLoading = false;

        if (response.success) {
          if (response.data.requiresOtp) {
            this.showOtpModal = true;
            this.otpMessage =
              response.data.otpMessage || 'OTP has been sent for verification';
            this.isNewDevice = response.data.isNewDevice || false;
            this.pendingUsername = loginData.username;
          } else {
            this.router.navigate(['/dashboard']);
          }
        } else {
          this.loginError = response.message || 'Login failed';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.loginError =
          error.error?.message || 'Login failed. Please try again.';
      },
    });
  }

  onVerifyOtp(): void {
    if (this.otpForm.invalid) {
      this.markFormGroupTouched(this.otpForm);
      return;
    }

    this.isLoading = true;
    this.otpError = '';

    const otpData = {
      otpCode: this.otpForm.value.otpCode,
      username: this.pendingUsername,
    };

    this.authService.verifyOtp(otpData).subscribe({
      next: (response) => {
        this.isLoading = false;

        if (response.success) {
          this.showOtpModal = false;
          this.router.navigate(['dashboard']);
        } else {
          this.otpError = response.message || 'OTP verification failed';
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
    this.isLoading = false;
  }

  resendOtp(): void {
    this.onLogin();
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  get username() {
    return this.loginForm.get('username');
  }
  get password() {
    return this.loginForm.get('password');
  }
  get otpCode() {
    return this.otpForm.get('otpCode');
  }

  onFieldEntered() {
    const username = this.loginForm.get('username')?.value;
    const password = this.loginForm.get('password')?.value;

    if (username && password) {
      const roleData = { username, password };
      this.getRoles(roleData);
    }
  }

  getRoles(roleData: { username: string; password: string }) {
    this.authService.getloggeduserRoles(roleData).subscribe((result) => {
      this.roles = result;
    });
  }
}
