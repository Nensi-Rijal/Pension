import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

interface TaxRate {
  id: string;
  fiscalYear: string;
  dateFrom: string;
  dateTo: string;
  mainBankCode: string;
  rates: TaxRateDetail[];
  isActive: boolean;
}

interface TaxRateDetail {
  rangeFrom: number;
  rangeTo: number | null;
  rate: number;
}

@Component({
  selector: 'app-tax-rate-define',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './tax-rate-define.html'
})
export class TaxRateDefine {
  
  /* ---------------------------------- Form --------------------------------- */
  taxRateForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSubmitting = false;
  isGenerating = false;
  
  /* ---------------------------- Tax Rate Data ---------------------------- */
  taxRates: TaxRate[] = [
    {
      id: 'TAX2023',
      fiscalYear: '2080/081',
      dateFrom: '2023-07-16',
      dateTo: '2024-07-15',
      mainBankCode: 'NRB001',
      isActive: true,
      rates: [
        { rangeFrom: 0, rangeTo: 500000, rate: 1 },
        { rangeFrom: 500001, rangeTo: 700000, rate: 10 },
        { rangeFrom: 700001, rangeTo: 1000000, rate: 20 },
        { rangeFrom: 1000001, rangeTo: 2000000, rate: 30 },
        { rangeFrom: 2000001, rangeTo: null, rate: 36 }
      ]
    },
    {
      id: 'TAX2022',
      fiscalYear: '2079/080',
      dateFrom: '2022-07-16',
      dateTo: '2023-07-15',
      mainBankCode: 'NRB001',
      isActive: false,
      rates: [
        { rangeFrom: 0, rangeTo: 400000, rate: 1 },
        { rangeFrom: 400001, rangeTo: 600000, rate: 10 },
        { rangeFrom: 600001, rangeTo: 900000, rate: 20 },
        { rangeFrom: 900001, rangeTo: 1800000, rate: 30 },
        { rangeFrom: 1800001, rangeTo: null, rate: 36 }
      ]
    }
  ];

  readonly BANKS = [
    { code: 'NRB001', name: 'Nepal Rastra Bank', nameNepali: 'नेपाल राष्ट्र बैंक' },
    { code: 'NBL001', name: 'Nepal Bank Limited', nameNepali: 'नेपाल बैंक लिमिटेड' },
    { code: 'RBB001', name: 'Rastriya Banijya Bank', nameNepali: 'राष्ट्रिय बाणिज्य बैंक' }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  initializeForm(): void {
    this.taxRateForm = this.fb.group({
      fiscalYear: ['', [Validators.required]],
      dateFrom: ['', [Validators.required]],
      dateTo: ['', [Validators.required]],
      mainBankCode: ['', [Validators.required]]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.taxRateForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Generate Tax Rates --------------------------- */
  
  onGenerate(): void {
    if (this.taxRateForm.invalid) {
      return;
    }

    this.isGenerating = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      const formData = this.taxRateForm.value;
      const newId = 'TAX' + new Date().getFullYear().toString().slice(2);
      
      // Deactivate all previous tax rates
      this.taxRates.forEach(rate => rate.isActive = false);
      
      // Add new tax rate (with default rates that can be edited)
      this.taxRates.unshift({
        id: newId,
        fiscalYear: formData.fiscalYear,
        dateFrom: formData.dateFrom,
        dateTo: formData.dateTo,
        mainBankCode: formData.mainBankCode,
        isActive: true,
        rates: [
          { rangeFrom: 0, rangeTo: 500000, rate: 1 },
          { rangeFrom: 500001, rangeTo: 700000, rate: 10 },
          { rangeFrom: 700001, rangeTo: 1000000, rate: 20 },
          { rangeFrom: 1000001, rangeTo: 2000000, rate: 30 },
          { rangeFrom: 2000001, rangeTo: null, rate: 36 }
        ]
      });

      this.isGenerating = false;
      this.taxRateForm.reset();
    }, 2000);
  }

  /* --------------------------- Toggle Status ----------------------------- */
  
  toggleStatus(rate: TaxRate): void {
    // TODO: Replace with actual backend service call
    if (rate.isActive) return; // Cannot deactivate active rate
    
    // Deactivate all rates first
    this.taxRates.forEach(r => r.isActive = false);
    rate.isActive = true;
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.taxRateForm.reset();
    this.isSubmitting = false;
    this.isGenerating = false;
  }

  /* ------------------------------ Cancel ---------------------------------- */
  
  onCancel(): void {
    this.router.navigate(['/system-admin']);
  }

  /* --------------------------- Format Date -------------------------------- */
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /* --------------------------- Get Bank Name ----------------------------- */
  
  getBankName(bankCode: string): string {
    const bank = this.BANKS.find(b => b.code === bankCode);
    return bank ? bank.name : '';
  }
}