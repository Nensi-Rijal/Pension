import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DeviceService } from '../../services/device.service';

interface RegistrationData {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  role: string;
  deviceFingerprint?: string;
  deviceName?: string;
  browserInfo?: string;
  ipAddress?: string;
}

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.css']
})
export class Registration implements OnInit {
  registrationForm!: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  currentYear = new Date().getFullYear();
  isLoading = false;
  registrationError = '';
  registrationSuccess = '';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private deviceService: DeviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.registrationForm = this.formBuilder.group({
      // Basic required fields
      username: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z0-9._]+$/)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      fullName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]],
      phoneNumber: ['', [
        Validators.pattern(/^\+?[1-9]\d{1,14}$/)
      ]],
      role: ['', [Validators.required]] // Added role validation
    }, {
      validators: this.passwordMatchValidator
    });
  }

  // Custom validator for password confirmation
  private passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { 'passwordMismatch': true };
    }
    
    return null;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onRegister(): void {
    if (this.registrationForm.invalid) {
      this.markFormGroupTouched(this.registrationForm);
      return;
    }

    this.isLoading = true;
    this.registrationError = '';
    this.registrationSuccess = '';

    const registrationData: RegistrationData = {
      ...this.registrationForm.value,
      deviceFingerprint: this.deviceService.generateDeviceFingerprint(),
      deviceName: this.getDeviceName(),
      browserInfo: this.getBrowserInfo()
    };

    this.authService.register(registrationData).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.registrationSuccess = response.message || 'Registration successful!';
          // Redirect to login after successful registration
          setTimeout(() => {
            this.router.navigate(['/login'], {
              queryParams: {
                registered: 'true',
                username: registrationData.username
              }
            });
          }, 2000);
        } else {
          this.registrationError = response.message || 'Registration failed';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.registrationError = error.error?.message || 'Registration failed. Please try again.';
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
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
    if (ua.includes('Chrome')) return 'Chrome';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Safari')) return 'Safari';
    if (ua.includes('Edge')) return 'Edge';
    return 'Unknown Browser';
  }

  // Getter methods for template
  get username() { return this.registrationForm.get('username'); }
  get password() { return this.registrationForm.get('password'); }
  get confirmPassword() { return this.registrationForm.get('confirmPassword'); }
  get email() { return this.registrationForm.get('email'); }
  get fullName() { return this.registrationForm.get('fullName'); }
  get phoneNumber() { return this.registrationForm.get('phoneNumber'); }
  get role() { return this.registrationForm.get('role'); }
}
