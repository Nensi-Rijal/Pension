import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { AuthService } from '../../_services/auth.service';
import { Role } from '../../_services/interfaces';
import { debounce, debounceTime, distinctUntilChanged } from 'rxjs';
import { UtilsService } from '../../_services/utils.service';
import { MatDialog } from '@angular/material/dialog';
import { ResetPassword } from '../reset-password/reset-password';
import { defaultDialogConfig } from '../../_configs/default_dialog_config';
import { CommonService } from '../../_services/common.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgSelectModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  otpForm!: FormGroup;

  roles: any[] = [];
  fiscalYears: any[] = [];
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
    private dialog: MatDialog,
    private authService: AuthService,
    private commonService: CommonService,
    private utilsService: UtilsService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.loginForm.get('roleId')?.disable();
    this.getFiscalYears();
  }

  private initializeForms(): void {
    this.loginForm = this.fb.group({
      mapId: [null, Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(1)]],
      roleId: [null, Validators.required],
      officeCode: [null, Validators.required],
      fiscalYear: [null, Validators.required],
    });

    this.otpForm = this.fb.group({
      otpCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      username: [''],
      roleId: [null],
    });
  }

  private getFiscalYears() {
    this.isLoading = true;
    this.commonService.getFiscalYears().subscribe({
      next: (data) => {
        this.fiscalYears = data;
        this.loginForm.get('fiscalYear')?.setValue(data[0].fiscal_year);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onRoleChange() {
    const mapId = this.loginForm.get('mapId')?.value;
    if (!mapId) return;

    var mapData = this.roles.filter((x) => x.id == mapId)[0];
    this.loginForm.get('roleId')?.setValue(mapData.roleId);
    this.loginForm.get('officeCode')?.setValue(mapData.officeCode);
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.isLoading = true;
    this.loginError = '';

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
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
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
      username: this.loginForm.value.username,
      roleId: this.loginForm.value.roleId,
      officeCode: this.loginForm.value.officeCode,
      fiscalYear: this.loginForm.value.fiscalYear,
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
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }

  closeOtpModal(): void {
    this.showOtpModal = false;
    this.otpForm.reset();
    this.otpError = '';
  }

  resendOtp(): void {
    this.onLogin();
  }

  // onFieldEntered(): void {
  //   const { username, password } = this.loginForm.value;
  //   if (username && password) {
  //     this.getRoles({ username, password });
  //   }
  // }

  openResetPasswordDialog() {
    this.dialog.open(ResetPassword, {
      ...defaultDialogConfig,
      width: '500px',
    });
  }

  findUserRoles(): void {
    const { username, password } = this.loginForm.value;
    if (username && password) {
      this.getRoles({ username, password });
    }
  }

  private getRoles(roleData: { username: string; password: string }): void {
    this.isLoading = true;
    this.authService.getLoggedUserRoles(roleData).subscribe({
      next: (roles) => {
        this.roles = roles;
        if (roles.length > 0) {
          this.loginForm.get('roleId')?.enable();
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.roles = [];
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      formGroup.get(key)?.markAsTouched();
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
}
