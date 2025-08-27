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

interface Bank {
  code: string;
  name: string;
  nameNepali?: string;
  id: string; // <-- Add this for template compatibility
}
interface Branch {
  code: string;
  name: string;
  nameNepali?: string;
  bankCode: string;
  districtCode?: string;
  id: string; // <-- Add this for template compatibility
}
interface PensionerDetails {
  pensionId: string;
  name: string;
  type: string;
  category: string;
  post: string;
  level: string;
  pensionStartDate: string;
  scheme: string;
  monthlyPension: number;
  bankName: string;
  branchName: string;
}

@Component({
  selector: 'app-pensioner-bank-change',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './pensioner-bank-change.html'
})
export class PensionerBankChange implements OnInit {
  searchForm!: FormGroup;
  bankChangeForm!: FormGroup;

  isSearching = false;
  isChanging = false;
  searchPerformed = false;
  pensionerFound = false;

  foundPensioner: PensionerDetails | null = null;
  availableBanks: Bank[] = [];
  availableBranches: Branch[] = [];
  selectedNewBankBranches: Branch[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.searchForm = this.fb.group({
      pensionId: ['', [Validators.required]]
    });
    this.bankChangeForm = this.fb.group({
      newBankId: ['', Validators.required],
      newBranchId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Load banks and all branches from backend (for dropdown)
    this.http.get<any>('/api/system-users/banks').subscribe(res => {
      this.availableBanks = (res.data || []).map((b: any) => ({
        ...b,
        id: b.code,
        nameNepali: b.nameNepali || b.name // fallback if not present
      }));
    });
    this.http.get<any>('/api/system-users/bank-branches?bankCode=').subscribe(res => {
      this.availableBranches = (res.data || []).map((br: any) => ({
        ...br,
        id: br.code,
        nameNepali: br.nameNepali || br.name
      }));
    });
  }

  get BANKS(): Bank[] {
    return this.availableBanks;
  }

  isFieldInvalid(formName: 'search' | 'bankChange', field: string): boolean {
    const form = formName === 'search' ? this.searchForm : this.bankChangeForm;
    const control = form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSearch(): void {
    if (this.searchForm.invalid) return;
    this.isSearching = true;
    this.searchPerformed = false;
    this.pensionerFound = false;
    this.foundPensioner = null;
    this.bankChangeForm.reset();
    const pensionId = this.searchForm.get('pensionId')?.value;
    this.http.get<any>(`/api/pensioner-bank-change/search?pensionId=${encodeURIComponent(pensionId)}`).subscribe({
      next: (res) => {
        this.searchPerformed = true;
        this.isSearching = false;
        if (res && res.success && res.data) {
          this.pensionerFound = true;
          this.foundPensioner = {
            pensionId: res.data.pensionId,
            name: res.data.name,
            type: res.data.type,
            category: res.data.category,
            post: res.data.post,
            level: res.data.level,
            pensionStartDate: res.data.pensionStartDate,
            scheme: res.data.scheme,
            monthlyPension: res.data.monthlyPension,
            bankName: res.data.bankName,
            branchName: res.data.branchName || ''
          };
        } else {
          this.pensionerFound = false;
          this.foundPensioner = null;
        }
      },
      error: () => {
        this.isSearching = false;
        this.searchPerformed = true;
        this.pensionerFound = false;
        this.foundPensioner = null;
      }
    });
  }

  onBankChange(): void {
    const selectedBankId = this.bankChangeForm.get('newBankId')?.value;
    if (selectedBankId) {
      this.http.get<any>(`/api/system-users/bank-branches?bankCode=${selectedBankId}`).subscribe(res => {
        this.selectedNewBankBranches = (res.data || []).map((br: any) => ({
          ...br,
          id: br.code,
          nameNepali: br.nameNepali || br.name
        }));
        this.bankChangeForm.get('newBranchId')?.setValue('');
      });
    } else {
      this.selectedNewBankBranches = [];
    }
  }

  onChange(): void {
    if (this.bankChangeForm.invalid || !this.foundPensioner) return;
    this.isChanging = true;
    const selectedBank = this.availableBanks.find(b => b.id === this.bankChangeForm.get('newBankId')?.value);
    const selectedBranch = this.selectedNewBankBranches.find(b => b.id === this.bankChangeForm.get('newBranchId')?.value);
    const payload = {
      pensionId: this.foundPensioner.pensionId,
      newBankName: selectedBank?.name || '',
      newBranchName: selectedBranch?.name || ''
    };
    this.http.post<any>(`/api/pensioner-bank-change/change`, payload).subscribe({
      next: (res) => {
        this.isChanging = false;
        if (res && res.success) {
          alert('Bank changed successfully!');
          this.resetForm();
        } else {
          alert('Error: ' + (res.message || 'Failed to change bank'));
        }
      },
      error: (err) => {
        this.isChanging = false;
        alert('Error: ' + (err.error?.message || 'Failed to change bank'));
      }
    });
  }

  resetForm(): void {
    this.searchForm.reset();
    this.bankChangeForm.reset();
    this.searchPerformed = false;
    this.pensionerFound = false;
    this.foundPensioner = null;
    this.selectedNewBankBranches = [];
    this.isSearching = false;
    this.isChanging = false;
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}