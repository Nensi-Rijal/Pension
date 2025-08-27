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

/* ------------------------------------------------------------------+
   Data Interfaces                                                    |
+-------------------------------------------------------------------*/
interface Branch {
  code: string;
  name: string;
}

interface NepaliMonth {
  value: string;
  name: string;
}

interface PaymentRecord {
  pensionId: string;
  name: string;
  bank: string;
  account: string;
  amount: number;
  status: string;
}

@Component({
  selector: 'app-daily-pensioner-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './daily-pension-payment.html'
})
export class DailyPensionPayment implements OnInit {

  /* ------------------------------------------------------------------+
     Reactive Form Definition                                           |
  +-------------------------------------------------------------------*/
  pensionerPaymentForm!: FormGroup;

  /* ------------------------------------------------------------------+
     Static Data (replace with API calls later)                        |
  +-------------------------------------------------------------------*/
  readonly BRANCHES: Branch[] = [
    { code: 'NBL_KTM', name: 'Nepal Bank Ltd. - Kathmandu' },
    { code: 'NBL_PKR', name: 'Nepal Bank Ltd. - Pokhara' },
    { code: 'RBB_KTM', name: 'Rastriya Banijya Bank - Kathmandu' },
    { code: 'RBB_BRT', name: 'Rastriya Banijya Bank - Biratnagar' },
    { code: 'PMO_MAIN', name: 'PMO - Main Office' }
  ];

  readonly NEPALI_MONTHS: NepaliMonth[] = [
    { value: 'Baisakh', name: 'बैशाख (Baisakh)' },
    { value: 'Jestha', name: 'जेष्ठ (Jestha)' },
    { value: 'Ashadh', name: 'आषाढ (Ashadh)' },
    { value: 'Shrawan', name: 'श्रावण (Shrawan)' },
    { value: 'Bhadra', name: 'भाद्र (Bhadra)' },
    { value: 'Ashwin', name: 'आश्विन (Ashwin)' },
    { value: 'Kartik', name: 'कार्तिक (Kartik)' },
    { value: 'Mangsir', name: 'मंसिर (Mangsir)' },
    { value: 'Poush', name: 'पुष (Poush)' },
    { value: 'Magh', name: 'माघ (Magh)' },
    { value: 'Falgun', name: 'फाल्गुन (Falgun)' },
    { value: 'Chaitra', name: 'चैत्र (Chaitra)' }
  ];

  availableBranches: Branch[] = [];
  availableYears: number[] = [];
  nepaliMonths: NepaliMonth[] = this.NEPALI_MONTHS;
  paymentData: PaymentRecord[] = [];

  /* ------------------------------------------------------------------+
     UI State Management                                                |
  +-------------------------------------------------------------------*/
  isProcessing = false;
  isShowing = false;
  isGenerating = false;
  isPosting = false;
  hasShownData = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
    this.initializeData();
  }

  ngOnInit(): void {
    // Subscribe to main bank changes to update branches
    this.pensionerPaymentForm.get('mainBank')?.valueChanges.subscribe(value => {
      this.updateAvailableBranches(value);
    });
  }

  /* ------------------------------------------------------------------+
     Form Initialization                                                |
  +-------------------------------------------------------------------*/
  private initializeForm(): void {
    this.pensionerPaymentForm = this.fb.group({
      // Bank & Payment Details
      mainBank: ['', Validators.required],
      branch: [''],
      year: ['', Validators.required],
      month: ['', Validators.required],
      pensionType: ['', Validators.required],

      // Account & Cheque Information
      accountNo: [''],
      bankName: [''],
      chequeNo: [''],
      chequeDate: [''],
      downloadedAmount: [0],

      // Payment Summary
      count: [0],
      chequeAmount: [0],

      // System Configuration
      systemTypeP: [false],
      systemTypeN: [false],
      listTypePension: [false],
      listTypeTax: [false]
    });
  }

  private initializeData(): void {
    // Generate available years (current year and previous 5 years)
    const currentYear = new Date().getFullYear();
    this.availableYears = Array.from(
      { length: 6 }, 
      (_, i) => currentYear - i
    );
  }

  /* ------------------------------------------------------------------+
     Helper Methods                                                     |
  +-------------------------------------------------------------------*/
  isFieldInvalid(fieldName: string): boolean {
    const control = this.pensionerPaymentForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  private updateAvailableBranches(bankCode: string): void {
    if (bankCode) {
      this.availableBranches = this.BRANCHES.filter(branch => 
        branch.code.startsWith(bankCode)
      );
    } else {
      this.availableBranches = [];
    }
    
    // Reset branch selection
    this.pensionerPaymentForm.patchValue({ branch: '' });
  }

  canGenerate(): boolean {
    const count = this.pensionerPaymentForm.get('count')?.value || 0;
    return this.hasShownData && count === 0;
  }

  hasData(): boolean {
    return this.hasShownData && this.paymentData.length > 0;
  }

  /* ------------------------------------------------------------------+
     Form Actions                                                       |
  +-------------------------------------------------------------------*/
  onShow(): void {
    if (this.pensionerPaymentForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isShowing = true;
    this.isProcessing = true;

    const formData = this.pensionerPaymentForm.value;

    // Simulate API call to fetch payment data
    setTimeout(() => {
      // Generate sample data
      this.paymentData = this.generateSamplePaymentData();
      
      // Update form with calculated values
      this.pensionerPaymentForm.patchValue({
        count: this.paymentData.length,
        chequeAmount: this.paymentData.reduce((sum, record) => sum + record.amount, 0),
        downloadedAmount: this.paymentData.reduce((sum, record) => sum + record.amount, 0)
      });

      this.hasShownData = true;
      this.isShowing = false;
      this.isProcessing = false;

      console.log('PAYMENT DATA FETCHED:', {
        filters: formData,
        recordCount: this.paymentData.length,
        totalAmount: this.pensionerPaymentForm.get('chequeAmount')?.value
      });
    }, 2000);
  }

  onGenerate(): void {
    if (!this.canGenerate()) {
      alert('Generate button can only be pressed when count is zero.');
      return;
    }

    this.isGenerating = true;
    this.isProcessing = true;

    const formData = this.pensionerPaymentForm.value;

    setTimeout(() => {
      console.log('PAYMENT GENERATION:', {
        paymentDetails: formData,
        timestamp: new Date().toISOString()
      });

      // TODO: Replace with actual payment generation API call
      // this.paymentService.generatePayments(formData).subscribe(...)

      this.isGenerating = false;
      this.isProcessing = false;
      
      alert('Payment records generated successfully!');
      
      // Refresh data
      this.onShow();
    }, 3000);
  }

  onDownloadPMO(): void {
    if (!this.hasData()) return;

    console.log('DOWNLOAD PMO:', {
      recordCount: this.paymentData.length,
      totalAmount: this.pensionerPaymentForm.get('chequeAmount')?.value
    });

    // TODO: Implement actual download functionality
    // this.downloadService.downloadPMOReport(this.paymentData).subscribe(...)
    
    alert('PMO report download initiated!');
  }

  onDownloadBank(): void {
    if (!this.hasData()) return;

    console.log('DOWNLOAD BANK:', {
      bank: this.pensionerPaymentForm.get('mainBank')?.value,
      recordCount: this.paymentData.length
    });

    // TODO: Implement actual download functionality
    // this.downloadService.downloadBankReport(this.paymentData).subscribe(...)
    
    alert('Bank report download initiated!');
  }

  onPost(): void {
    if (!this.hasData()) return;

    this.isPosting = true;
    this.isProcessing = true;

    setTimeout(() => {
      console.log('POST PAYMENT:', {
        recordCount: this.paymentData.length,
        totalAmount: this.pensionerPaymentForm.get('chequeAmount')?.value
      });

      // TODO: Replace with actual posting API call
      // this.paymentService.postPayments(this.paymentData).subscribe(...)

      this.isPosting = false;
      this.isProcessing = false;
      
      alert('Payment records posted successfully!');
    }, 2500);
  }

  onCoveringLetter(): void {
    if (!this.hasData()) return;

    console.log('COVERING LETTER:', {
      bank: this.pensionerPaymentForm.get('mainBank')?.value,
      totalAmount: this.pensionerPaymentForm.get('chequeAmount')?.value
    });

    // TODO: Implement covering letter generation
    // this.letterService.generateCoveringLetter(formData).subscribe(...)
    
    alert('Covering letter generated successfully!');
  }

  /* ------------------------------------------------------------------+
     Helper Methods                                                     |
  +-------------------------------------------------------------------*/
  private markFormGroupTouched(): void {
    Object.keys(this.pensionerPaymentForm.controls).forEach(key => {
      const control = this.pensionerPaymentForm.get(key);
      control?.markAsTouched();
    });
  }

  private generateSamplePaymentData(): PaymentRecord[] {
    const sampleData: PaymentRecord[] = [
      {
        pensionId: 'PEN001',
        name: 'Ram Bahadur Thapa',
        bank: 'Nepal Bank Limited',
        account: '0123456789',
        amount: 25000,
        status: 'Active'
      },
      {
        pensionId: 'PEN002',
        name: 'Sita Devi Sharma',
        bank: 'Rastriya Banijya Bank',
        account: '9876543210',
        amount: 30000,
        status: 'Active'
      },
      {
        pensionId: 'PEN003',
        name: 'Krishna Prasad Oli',
        bank: 'Nepal Bank Limited',
        account: '5555666677',
        amount: 22000,
        status: 'Pending'
      }
    ];

    return sampleData;
  }
}
