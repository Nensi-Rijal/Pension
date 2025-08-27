import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { VoucherService } from '../../../services/voucher.service';
import { PensionerMasterDataService } from '../../../services/pensioner-master-data.service';
import { HttpClient } from '@angular/common/http';

// Updated interface to include all fields from the HTML
interface MainPensioner {
  pensionId: string;
  sanketNo: string;
  nameNep: string;
  nameEng: string;
  type: string;
  category: string;
  post: string;
  level: string;
  pensionAmount: number;
  pensionScheme: string;
  retiredOffice: string;
  retiredDate: string;
  dateOfBirth: string;
  district?: string;
  bankName?: string;
  bankBranch?: string;
  verificationStatus?: string;
}

@Component({
  selector: 'app-voucher-calculation',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './voucher-calculation.html',
})
export class VoucherCalculation implements OnInit {
  voucherForm!: FormGroup;

  // Master data
  schemes: any[] = [];
  types: any[] = [];
  posts: any[] = [];
  levels: any[] = [];
  ageBrackets: any[] = [];
  taxRates: any[] = [];

  // UI State
  isCalculating = false;
  isProcessing = false;
  pensionerInfo: MainPensioner | null = null;
  pensionerNotFound = false;
  calculationResult: any = null;
  isContinuing = false; // For the 'Continue' button state
  transactionData: any[] = []; // For the transaction history table
  calculatedAmounts = {
    // For readonly final amount fields
    calculationAmount: 0,
    totalAdjustmentAmt: 0,
    totalPaymentAmt: 0,
    statementAmount: 0,
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private voucherService: VoucherService,
    private masterData: PensionerMasterDataService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    // Load master data from backend
    this.masterData.getSchemes().subscribe((res) => (this.schemes = res));
    this.masterData.getTypes().subscribe((res) => (this.types = res));
    this.masterData.getPosts().subscribe((res) => (this.posts = res));
    this.masterData.getLevels().subscribe((res) => (this.levels = res));
    this.masterData.getAgeBrackets().subscribe((res) => (this.ageBrackets = res));
    this.masterData.getTaxRates().subscribe((res) => (this.taxRates = res));
  }

  // Updated to include all form controls from the HTML
  private initializeForm(): void {
    this.voucherForm = this.fb.group({
      // Search
      pensionId: ['', Validators.required],
      // Details
      nominee: [''],
      newScheme: [''],
      remarks: [''],
      // Parameters
      startDate: [''],
      calculationType: ['', Validators.required],
      scheme: [''],
      startAmount: [null],
      endDate: [''],
      // Final Calculation
      calculationFromDate: ['', Validators.required],
      calculationToDate: ['', Validators.required],
      newPensionStartDate: [''],
      newPensionEndDate: [''],
      newPensionAmount: [null],
      age60Amount: [null],
      age75Amount: [null],
      age85Amount: [null],
      // Final Amounts
      tax: [null],
      statementDate: [''],
      transferToGovtAdj: [null],
      paymentFromBankAc: [null],
      additionalPayAmount: [null],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.voucherForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  // --- Pensioner Info Fetch from backend ---
  onFindPensioner(): void {
    const pensionId = this.voucherForm.get('pensionId')?.value?.trim();
    if (!pensionId) {
      this.pensionerInfo = null;
      this.pensionerNotFound = false;
      return;
    }
    this.isProcessing = true;
    this.pensionerNotFound = false;
    this.pensionerInfo = null;
    this.calculationResult = null;
    this.transactionData = []; // Clear previous data

    // Use backend API to fetch main pensioner by ID
    this.http
      .get<any>(`/api/pensioners/main/${encodeURIComponent(pensionId)}`)
      .subscribe({
        next: (res) => {
          const found = res.data;
          if (found) {
            this.pensionerInfo = {
              pensionId: found.pensionId,
              sanketNo: found.sanketNo,
              nameNep: found.nameNep,
              nameEng: found.nameEng,
              type: found.type,
              category: found.category,
              post: found.post,
              level: found.level,
              pensionAmount: found.pensionAmount,
              pensionScheme: found.pensionScheme,
              retiredOffice: found.retiredOffice,
              retiredDate: found.retiredDate,
              dateOfBirth: found.dateOfBirth,
              district: found.district,
              bankName: found.bankName || 'N/A', // Populate from API
              bankBranch: found.bankBranch || 'N/A', // Populate from API
              verificationStatus: found.verificationStatus || 'Verified', // Populate from API
            };
            this.pensionerNotFound = false;
            // TODO: Fetch transaction data as well
            // this.fetchTransactionData(pensionId);
          } else {
            this.pensionerInfo = null;
            this.pensionerNotFound = true;
          }
          this.isProcessing = false;
        },
        error: () => {
          this.pensionerInfo = null;
          this.pensionerNotFound = true;
          this.isProcessing = false;
        },
      });
  }

  onPensionIdChange(): void {
    if (this.pensionerInfo || this.pensionerNotFound) {
      this.pensionerNotFound = false;
      this.pensionerInfo = null;
      this.calculationResult = null;
      this.transactionData = [];
    }
  }

  // --- Form Actions ---

  toggleContinue(): void {
    this.isContinuing = !this.isContinuing;
    if (this.isContinuing) {
      this.voucherForm.get('endDate')?.setValue('');
    }
  }

  onReset(): void {
    this.initializeForm();
    this.pensionerInfo = null;
    this.pensionerNotFound = false;
    this.calculationResult = null;
    this.transactionData = [];
    this.isContinuing = false;
    this.isCalculating = false;
    this.isProcessing = false;
  }

  // --- Calculation Submission ---
  onSubmit(): void {
    if (this.voucherForm.invalid || !this.pensionerInfo) return;
    this.isCalculating = true;
    this.isProcessing = true;
    this.calculationResult = null;

    const payload = this.voucherForm.value;
    // You might want to structure the payload differently based on backend needs
    // For example:
    // const payload = {
    //   pensionId: this.pensionerInfo.pensionId,
    //   calculationParams: { ...this.voucherForm.value }
    // };

    this.voucherService.calculateVoucher(payload).subscribe({
      next: (res) => {
        this.calculationResult = res;
        this.isCalculating = false;
        this.isProcessing = false;
      },
      error: (err) => {
        alert('Calculation failed: ' + (err.error?.message || err.message));
        this.isCalculating = false;
        this.isProcessing = false;
      },
    });
  }

  // --- Download Voucher Statement as PDF ---
  onDownloadStatement(): void {
    if (!this.calculationResult?.voucherId) return;
    this.voucherService
      .getVoucherStatementPdf(this.calculationResult.voucherId)
      .subscribe({
        next: (blob: Blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `voucher-statement-${this.calculationResult.voucherId}.pdf`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          a.remove();
        },
        error: () => {
          alert('Failed to download voucher statement PDF.');
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}