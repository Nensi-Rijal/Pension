
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface District {
  id: number;
  code: string;
  name: string;
  province: string;
}

interface Bank {
  id: number;
  code: string;
  name: string;
}

interface Branch {
  id: number;
  code: string;
  name: string;
  bank: Bank;
  districtCode: string;
}

interface MenuCodeDto {
  code: string;
  description: string;
}

interface AccessTypeDto {
  code: string;
  name: string;
}

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './branch-user-create.html'
})
export class BranchUserCreate implements OnInit {
  userCreateForm!: FormGroup;

  availableAccessTypes: AccessTypeDto[] = [];
  availableDistricts: District[] = [];
  availableBanks: Bank[] = [];
  selectedBankBranches: Branch[] = [];
  availableMenuCodes: MenuCodeDto[] = [];
  menuEnabled = false;
  isSubmitting = false;
  showPwd = false;
  showRePwd = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.userCreateForm = this.fb.group({
      newUserId: ['', Validators.required],
      accessType: ['', Validators.required],
      userGroup: ['', Validators.required],
      name: ['', Validators.required],
      office: ['', Validators.required],
      mobileNo: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      district: ['', Validators.required],
      menuCodes: [{ value: [], disabled: true }, Validators.required],
      validUpto: [{ value: '', disabled: true }, Validators.required],
      mainBank: [{ value: '', disabled: true }, Validators.required],
      branch: [{ value: '', disabled: true }, Validators.required],
      status: ['ACTIVE', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rePassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    this.loadNextUserId();
    this.loadAccessTypes();
    this.loadDistricts();
    this.loadBanks();
  }

  loadNextUserId(): void {
    this.http.get<any>('/api/system-users/next-user-id').subscribe(res => {
      this.userCreateForm.patchValue({ newUserId: res.data.suggestedUserId });
    });
  }

  loadAccessTypes(): void {
    this.http.get<any>('/api/system-users/access-types').subscribe(res => {
      this.availableAccessTypes = res.data;
      if (this.availableAccessTypes.length) {
        this.userCreateForm.patchValue({ accessType: this.availableAccessTypes[0].code + ' - ' + this.availableAccessTypes[0].name });
      }
    });
  }

  loadDistricts(): void {
    this.http.get<any>('/api/system-users/districts').subscribe(res => {
      this.availableDistricts = res.data;
    });
  }

  loadBanks(): void {
    this.http.get<any>('/api/system-users/banks').subscribe(res => {
      this.availableBanks = res.data;
    });
  }

  onUserGroupChange(): void {
    const group = this.userCreateForm.get('userGroup')?.value;
    if (!group) { return; }
    this.http.get<any>(`/api/system-users/menu-codes?userGroup=${group}`).subscribe(res => {
      this.availableMenuCodes = res.data;
      this.menuEnabled = true;
      ['menuCodes', 'validUpto', 'mainBank', 'branch'].forEach(ctrl =>
        this.userCreateForm.get(ctrl)?.enable()
      );
      this.userCreateForm.patchValue({
        menuCodes: [],
        mainBank: '',
        branch: '',
        validUpto: this.defaultValidDate()
      });
      this.selectedBankBranches = [];
    });
  }

  onBankChange(): void {
    const selectedBankCode = this.userCreateForm.get('mainBank')?.value;
    if (selectedBankCode) {
      this.http.get<any>(`/api/system-users/bank-branches?bankCode=${selectedBankCode}`)
        .subscribe(res => {
          this.selectedBankBranches = res.data;
          this.userCreateForm.patchValue({ branch: '' });
        });
    } else {
      this.selectedBankBranches = [];
      this.userCreateForm.patchValue({ branch: '' });
    }
  }

  private defaultValidDate(): string {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().substring(0, 10);
  }

  isInvalid(field: string): boolean {
    const c = this.userCreateForm.get(field);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }

  toggleEye(which: 'pwd' | 'repwd'): void {
    if (which === 'pwd') this.showPwd = !this.showPwd;
    if (which === 'repwd') this.showRePwd = !this.showRePwd;
  }

  private passwordMatchValidator(form: FormGroup) {
    const pw = form.get('password');
    const rep = form.get('rePassword');
    if (pw && rep && pw.value !== rep.value) {
      rep.setErrors({ mismatch: true });
    } else if (rep?.errors?.['mismatch']) {
      delete rep.errors['mismatch'];
      if (Object.keys(rep.errors).length === 0) {
        rep.setErrors(null);
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.userCreateForm.invalid) { return; }
    this.isSubmitting = true;
    const formValue = this.userCreateForm.getRawValue();
    const payload = {
      userId: formValue.newUserId,
      accessType: formValue.accessType,
      userGroup: formValue.userGroup,
      name: formValue.name,
      office: formValue.office,
      mobileNo: formValue.mobileNo,
      email: formValue.email,
      districtCode: formValue.district,
      menuCodes: formValue.menuCodes,
      validUpto: formValue.validUpto,
      mainBankCode: formValue.mainBank,
      branchCode: formValue.branch,
      status: formValue.status,
      password: formValue.password
    };
    this.http.post<any>('/api/system-users/create', payload).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        alert('User created successfully!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isSubmitting = false;
        alert(err.error?.message || 'Failed to create user');
      }
    });
  }

  onCancel(): void { this.router.navigate(['/dashboard']); }
}