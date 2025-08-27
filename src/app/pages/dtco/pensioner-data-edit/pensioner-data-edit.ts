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
  code: string; name: string;
}
interface Bank {
  code: string; name: string;
}
interface Branch {
  code: string; name: string; bankCode: string; districtCode?: string;
}

@Component({
  selector: 'app-pensioner-data-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './pensioner-data-edit.html'
})
export class PensionerDataEdit implements OnInit {

  pensionerEditForm!: FormGroup;

  // --- Dynamic dropdown data ---
  availableDistricts: District[] = [];
  availableBanks: Bank[] = [];
  allBranches: Branch[] = [];
  selectedBankBranches: Branch[] = [];
  types: string[] = [];
  categories: string[] = [];
  posts: string[] = [];
  levels: string[] = [];
  schemes: string[] = [];
  statuses: string[] = [];
  verificationStatuses: string[] = [];
  pensionTypes: string[] = [];

  pensionerFound = false;
  pensionerNotFound = false;
  isUpdating = false;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    // Load all dropdown data from backend (as dynamic as possible)
    this.http.get<any>('/api/pensioners/dropdown-data').subscribe(res => {
      const data = res.data;
      this.availableDistricts = data.districts || [];
      this.availableBanks = data.banks || [];
      this.allBranches = data.branches || [];
      this.types = data.types || [];
      this.categories = data.categories || [];
      this.posts = data.posts || [];
      this.levels = data.levels || [];
      this.schemes = data.schemes || [];
      this.statuses = data.statuses || [];
      this.verificationStatuses = data.verificationStatuses || [];
      this.pensionTypes = data.pensionTypes || [];
    });
  }

  private initializeForm(): void {
    this.pensionerEditForm = this.fb.group({
      // Search
      pensionId: ['', Validators.required],

      // Personal Information
      nameEng: ['', Validators.required],
      nameNep: ['', Validators.required],
      gender: [''],
      dateOfBirth: [''],
      citizenshipNo: [''],
      nationalId: [''],
      panNo: [''],
      mobileNo: ['', [Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.email]],
      address: [''],

      // Service Information
      type: ['', Validators.required],
      category: ['', Validators.required],
      post: ['', Validators.required],
      level: ['', Validators.required],
      office: [''],
      district: [''],
      retiredOffice: [''],
      retiredDate: ['', Validators.required],

      // Pension Information
      pensionStartDate: ['', Validators.required],
      startPension: ['', Validators.required],
      currentPension: ['', Validators.required],
      scheme: ['', Validators.required],
      pensionType: [''],
      accountNo: [''],
      bankName: ['', Validators.required],
      branch: ['', Validators.required],

      // Status Information
      status: ['Active'],
      verificationStatus: ['Verified'],
      dateOfDeath: [''],
      remarks: ['']
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.pensionerEditForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onFindPensioner(): void {
    const pensionId = this.pensionerEditForm.get('pensionId')?.value?.trim();
    if (!pensionId) {
      this.pensionerFound = false;
      this.pensionerNotFound = false;
      return;
    }
    this.pensionerNotFound = false;
    this.pensionerFound = false;
    this.isProcessing = true;

    this.http.get<any>(`/api/pensioners/edit/${pensionId}`).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.pensionerFound = true;
          this.pensionerNotFound = false;
          this.pensionerEditForm.patchValue(res.data);
          this.loadBranchesForBank(res.data.bankName);
        } else {
          this.pensionerFound = false;
          this.pensionerNotFound = true;
        }
        this.isProcessing = false;
      },
      error: () => {
        this.pensionerFound = false;
        this.pensionerNotFound = true;
        this.isProcessing = false;
      }
    });
  }

  onBankChange(): void {
    const selectedBankCode = this.pensionerEditForm.get('bankName')?.value;
    if (selectedBankCode) {
      this.loadBranchesForBank(selectedBankCode);
      this.pensionerEditForm.patchValue({ branch: '' });
    } else {
      this.selectedBankBranches = [];
    }
  }

  private loadBranchesForBank(bankCode: string): void {
    this.selectedBankBranches = this.allBranches.filter(
      branch => branch.bankCode === bankCode
    );
  }

  onSubmit(): void {
    if (this.pensionerEditForm.invalid || !this.pensionerFound) {
      return;
    }
    this.isUpdating = true;
    this.isProcessing = true;
    const formData = this.pensionerEditForm.value;
    const pensionId = formData.pensionId;

    this.http.put<any>(`/api/pensioners/edit/${pensionId}`, formData).subscribe({
      next: (res) => {
        this.isUpdating = false;
        this.isProcessing = false;
        if (res.success) {
          alert('Pensioner data updated successfully!');
          this.router.navigate(['/dashboard']);
        } else {
          alert('Failed to update: ' + (res.message || 'Unknown error'));
        }
      },
      error: (err) => {
        this.isUpdating = false;
        this.isProcessing = false;
        alert('Update failed: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }

  onReset(): void {
    if (this.pensionerFound) {
      this.onFindPensioner();
    } else {
      this.pensionerEditForm.reset();
      this.pensionerFound = false;
      this.pensionerNotFound = false;
      this.selectedBankBranches = [];
    }
  }

  onPensionIdChange(): void {
    this.pensionerNotFound = false;
    this.pensionerFound = false;
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}