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
  disabled = true;
  roles: any = [];
  public readonly currentYear: number;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.currentYear = new Date().getFullYear();
  }

  ngOnInit(): void {
    this.initializeForms();
  }

  private initializeForms(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      roleId:  [{ value: 0, disabled: !this.roles || this.roles.length === 0 },[Validators.required]],
    });

    this.otpForm = this.formBuilder.group({
      otpCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      username: [''],
      roleId: [''],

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
      roleId: this.loginForm.value.roleId,
    };

    this.authService.login(loginData).subscribe({
      next: (response) => {
        this.isLoading = false;
        debugger
        console.log(response.newDevice)
        console.log(!response.newDevice)
        if(response.newDevice){
          debugger
          this.showOtpModal = true;
          this.otpMessage ='OTP has been sent for verification';
          this.isNewDevice = response.newDevice || false;
        }
        else{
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

  onVerifyOtp(): void {
    if (this.otpForm.invalid) {
      this.markFormGroupTouched(this.otpForm);
      return;
    }

    this.isLoading = true;
    this.otpError = '';

    const otpData = {
      otpCode: this.otpForm.value.otpCode,
      username: this.loginForm.get('username')?.value,
      roleId: Number(this.loginForm.get('roleId')?.value),
    };
    this.authService.verifyOtp(otpData).subscribe({
      next: (response) => {
        this.isLoading = false;

        if (!response.newDevice) {
          this.showOtpModal = false;
          this.router.navigate(['dashboard']);
        } else {
          this.otpError ='OTP verification failed';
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
         if (!this.roles || this.roles.length === 0) {
  this.loginForm.get('roleId')?.disable();
} else {
  this.loginForm.get('roleId')?.enable();
}
    });
  }
}
