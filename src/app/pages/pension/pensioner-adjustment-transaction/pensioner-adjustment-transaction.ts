// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import {
//   ReactiveFormsModule,
//   FormsModule,
//   FormBuilder,
//   FormGroup,
//   Validators
// } from '@angular/forms';

// interface PensionerDetails {
//   pensionId: string;
//   name: string;
//   type: string;
//   category: string;
//   post: string;
//   level: string;
//   pensionStartDate: string;
//   scheme: string;
//   monthlyPension: number;
//   bankName: string;
//   branchName: string;
//   accountNo: string;
//   balance: number;
// }

// @Component({
//   selector: 'app-pensioner-adjustment-transaction',
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule],
//   templateUrl: './pensioner-adjustment-transaction.html'
// })
// export class PensionerAdjustmentTransaction {
  
//   /* ---------------------------------- Form --------------------------------- */
//   searchForm!: FormGroup;
//   adjustmentForm!: FormGroup;
  
//   /* -------------------------------- UI State ------------------------------- */
//   isSearching = false;
//   isPosting = false;
//   searchPerformed = false;
//   pensionerFound = false;
  
//   /* ---------------------------- Transaction Data -------------------------- */
//   foundPensioner: PensionerDetails | null = null;
//   currentTransactionNo = 1368858;
//   presentDate = '2082.04.04';
//   transactionDate = '2082.04.04';
  
//   // Static data - will be replaced by backend service calls
//   readonly MOCK_PENSIONERS: PensionerDetails[] = [
//     {
//       pensionId: 'PEN001',
//       name: 'Ram Bahadur Sharma',
//       type: 'Government Employee',
//       category: 'Class A',
//       post: 'Section Officer',
//       level: '7',
//       pensionStartDate: '2077.01.15',
//       scheme: 'Government Pension Scheme',
//       monthlyPension: 25000,
//       bankName: 'Nepal Bank Limited',
//       branchName: 'Kathmandu Main Branch',
//       accountNo: '1234567890',
//       balance: 150000
//     },
//     {
//       pensionId: 'PEN002',
//       name: 'Sita Devi Poudel',
//       type: 'Government Employee',
//       category: 'Class B',
//       post: 'Assistant',
//       level: '5',
//       pensionStartDate: '2076.06.10',
//       scheme: 'Government Pension Scheme',
//       monthlyPension: 18500,
//       bankName: 'Rastriya Banijya Bank',
//       branchName: 'Bhaktapur Branch',
//       accountNo: '9876543210',
//       balance: 95000
//     }
//   ];

//   constructor(private fb: FormBuilder, private router: Router) {
//     this.searchForm = this.fb.group({
//       pensionId: ['', [Validators.required, Validators.pattern(/^PEN\d{3}$/)]]
//     });

//     this.adjustmentForm = this.fb.group({
//       paymentType: ['', Validators.required],
//       transactionNo: [{ value: '', disabled: true }],
//       paymentFromDate: ['', Validators.required],
//       paymentToDate: ['', Validators.required],
//       monthlyPensionAmount: [0, [Validators.required, Validators.min(0)]],
//       transactionAmount: [0, [Validators.required, Validators.min(0)]],
//       transferFromAccount: [0, [Validators.min(0)]],
//       additionalPayment: [0, [Validators.min(0)]],
//       tax: [0, [Validators.min(0)]],
//       particulars: ['', Validators.required]
//     });
//   }

//   /* ---------------------------- Helper Methods ---------------------------- */
  
//   isFieldInvalid(formName: 'search' | 'adjustment', field: string): boolean {
//     const form = formName === 'search' ? this.searchForm : this.adjustmentForm;
//     const control = form.get(field);
//     return !!(control && control.invalid && (control.dirty || control.touched));
//   }

//   /* ---------------------------- Search Pensioner -------------------------- */
  
//   onSearch(): void {
//     if (this.searchForm.invalid) {
//       return;
//     }

//     this.isSearching = true;
//     this.searchPerformed = false;
//     this.pensionerFound = false;
//     this.foundPensioner = null;
//     this.adjustmentForm.reset();

//     const pensionId = this.searchForm.get('pensionId')?.value;

//     // TODO: Replace with actual backend service call
//     setTimeout(() => {
//       // Mock search logic - replace with service call
//       const pensioner = this.MOCK_PENSIONERS.find(p => p.pensionId === pensionId);

//       this.searchPerformed = true;
//       this.isSearching = false;

//       if (pensioner) {
//         this.pensionerFound = true;
//         this.foundPensioner = pensioner;
//         // Initialize form with default values
//         this.adjustmentForm.patchValue({
//           monthlyPensionAmount: 0,
//           transactionAmount: 0,
//           transferFromAccount: 0,
//           additionalPayment: 0,
//           tax: 0
//         });
//       } else {
//         this.pensionerFound = false;
//         this.foundPensioner = null;
//       }
//     }, 1500);
//   }

//   /* -------------------------- Payment Type Change ------------------------- */
  
//   onPaymentTypeChange(): void {
//     const paymentType = this.adjustmentForm.get('paymentType')?.value;
//     if (paymentType) {
//       // Increment transaction number when payment type is selected
//       this.currentTransactionNo++;
//       this.adjustmentForm.get('transactionNo')?.setValue(this.currentTransactionNo.toString());
//     }
//   }

//   /* ---------------------------- Post Transaction -------------------------- */
  
//   onPost(): void {
//     if (this.adjustmentForm.invalid || !this.foundPensioner) {
//       return;
//     }

//     this.isPosting = true;

//     // TODO: Replace with actual backend service call
//     setTimeout(() => {
//       console.log('Posting adjustment transaction:', {
//         pensioner: this.foundPensioner?.pensionId,
//         paymentType: this.adjustmentForm.get('paymentType')?.value,
//         transactionNo: this.adjustmentForm.get('transactionNo')?.value,
//         amount: this.adjustmentForm.get('transactionAmount')?.value
//       });
      
//       this.isPosting = false;
      
//       // TODO: Show success message and navigate or reset
//       this.router.navigate(['/dashboard']);
//     }, 2000);
//   }

//   /* --------------------------- Print Payment Slip ------------------------- */
  
//   onPrintSlip(): void {
//     if (this.adjustmentForm.invalid || !this.foundPensioner) {
//       return;
//     }

//     // TODO: Generate and print payment slip
//     console.log('Printing payment slip for:', this.foundPensioner?.pensionId);
//     window.print();
//   }

//   /* ----------------------------- Reset Form ------------------------------- */
  
//   resetForm(): void {
//     this.searchForm.reset();
//     this.adjustmentForm.reset();
//     this.searchPerformed = false;
//     this.pensionerFound = false;
//     this.foundPensioner = null;
//     this.isSearching = false;
//     this.isPosting = false;
//     this.currentTransactionNo = 1368858; // Reset to initial value
//   }

//   /* ------------------------------ Cancel ---------------------------------- */
  
//   onCancel(): void {
//     this.router.navigate(['/dashboard']);
//   }

//   /* -------------------------- Format Currency ----------------------------- */
  
//   formatCurrency(amount: number): string {
//     return new Intl.NumberFormat('en-NP', {
//       style: 'currency',
//       currency: 'NPR',
//       minimumFractionDigits: 2
//     }).format(amount);
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, ComponentRef, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
// Import the PaymentSlip component and interface
import { PaymentSlipComponent, PaymentSlipData } from '../../../payment-slip/payment-slip';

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
  accountNo: string;
  balance: number;
}

@Component({
  selector: 'app-pensioner-adjustment-transaction',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, PaymentSlipComponent],
  templateUrl: './pensioner-adjustment-transaction.html'
})
export class PensionerAdjustmentTransaction {
  
  /* ---------------------------------- Form --------------------------------- */
  searchForm!: FormGroup;
  adjustmentForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSearching = false;
  isPosting = false;
  searchPerformed = false;
  pensionerFound = false;
  showPaymentSlip = false;
  
  /* ---------------------------- Transaction Data -------------------------- */
  foundPensioner: PensionerDetails | null = null;
  currentTransactionNo = 1368858;
  presentDate = '2082.04.04';
  transactionDate = '2082.04.04';
  paymentSlipData: PaymentSlipData | null = null;
  
  // Static data - will be replaced by backend service calls
  readonly MOCK_PENSIONERS: PensionerDetails[] = [
    {
      pensionId: 'PEN001',
      name: 'Ram Bahadur Sharma',
      type: 'Government Employee',
      category: 'Class A',
      post: 'Section Officer',
      level: '7',
      pensionStartDate: '2077.01.15',
      scheme: 'Government Pension Scheme',
      monthlyPension: 25000,
      bankName: 'Nepal Bank Limited',
      branchName: 'Kathmandu Main Branch',
      accountNo: '1234567890',
      balance: 150000
    },
    {
      pensionId: 'PEN002',
      name: 'Sita Devi Poudel',
      type: 'Government Employee',
      category: 'Class B',
      post: 'Assistant',
      level: '5',
      pensionStartDate: '2076.06.10',
      scheme: 'Government Pension Scheme',
      monthlyPension: 18500,
      bankName: 'Rastriya Banijya Bank',
      branchName: 'Bhaktapur Branch',
      accountNo: '9876543210',
      balance: 95000
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.searchForm = this.fb.group({
      pensionId: ['', [Validators.required, Validators.pattern(/^PEN\d{3}$/)]]
    });

    this.adjustmentForm = this.fb.group({
      paymentType: ['', Validators.required],
      transactionNo: [{ value: '', disabled: true }],
      paymentFromDate: ['', Validators.required],
      paymentToDate: ['', Validators.required],
      monthlyPensionAmount: [0, [Validators.required, Validators.min(0)]],
      transactionAmount: [0, [Validators.required, Validators.min(0)]],
      transferFromAccount: [0, [Validators.min(0)]],
      additionalPayment: [0, [Validators.min(0)]],
      tax: [0, [Validators.min(0)]],
      particulars: ['', Validators.required]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(formName: 'search' | 'adjustment', field: string): boolean {
    const form = formName === 'search' ? this.searchForm : this.adjustmentForm;
    const control = form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Search Pensioner -------------------------- */
  
  onSearch(): void {
    if (this.searchForm.invalid) {
      return;
    }

    this.isSearching = true;
    this.searchPerformed = false;
    this.pensionerFound = false;
    this.foundPensioner = null;
    this.adjustmentForm.reset();
    this.showPaymentSlip = false;

    const pensionId = this.searchForm.get('pensionId')?.value;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      // Mock search logic - replace with service call
      const pensioner = this.MOCK_PENSIONERS.find(p => p.pensionId === pensionId);

      this.searchPerformed = true;
      this.isSearching = false;

      if (pensioner) {
        this.pensionerFound = true;
        this.foundPensioner = pensioner;
        // Initialize form with default values
        this.adjustmentForm.patchValue({
          monthlyPensionAmount: 0,
          transactionAmount: 0,
          transferFromAccount: 0,
          additionalPayment: 0,
          tax: 0
        });
      } else {
        this.pensionerFound = false;
        this.foundPensioner = null;
      }
    }, 1500);
  }

  /* -------------------------- Payment Type Change ------------------------- */
  
  onPaymentTypeChange(): void {
    const paymentType = this.adjustmentForm.get('paymentType')?.value;
    if (paymentType) {
      // Increment transaction number when payment type is selected
      this.currentTransactionNo++;
      this.adjustmentForm.get('transactionNo')?.setValue(this.currentTransactionNo.toString());
    }
  }

  /* ---------------------------- Post Transaction -------------------------- */
  
  onPost(): void {
    // Check only essential fields instead of entire form validity
    if (!this.foundPensioner) {
      return;
    }

    const paymentType = this.adjustmentForm.get('paymentType')?.value;
    const particulars = this.adjustmentForm.get('particulars')?.value;
    
    if (!paymentType || !particulars) {
      // Mark specific fields as touched to show validation errors
      this.adjustmentForm.get('paymentType')?.markAsTouched();
      this.adjustmentForm.get('particulars')?.markAsTouched();
      return;
    }

    this.isPosting = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      console.log('Posting adjustment transaction:', {
        pensioner: this.foundPensioner?.pensionId,
        paymentType: paymentType,
        transactionNo: this.adjustmentForm.get('transactionNo')?.value,
        amount: this.adjustmentForm.get('transactionAmount')?.value
      });
      
      this.isPosting = false;
      
      // TODO: Show success message and navigate or reset
      // this.router.navigate(['/dashboard']);
    }, 2000);
  }

  /* --------------------------- Generate Payment Slip Data ------------------------- */
  
  generatePaymentSlipData(): PaymentSlipData {
    if (!this.foundPensioner) {
      throw new Error('No pensioner data found');
    }

    return {
      voucherNo: this.adjustmentForm.get('transactionNo')?.value || this.currentTransactionNo.toString(),
      date: this.transactionDate,
      pensionId: this.foundPensioner.pensionId,
      accountNo: this.foundPensioner.accountNo,
      name: this.foundPensioner.name,
      address: 'काठमाडौं, नेपाल', // This should come from pensioner data
      type: this.foundPensioner.type,
      post: this.foundPensioner.post,
      category: this.foundPensioner.category,
      retirementOffice: 'निवृत्तभरण व्यवस्थापन कार्यालय',
      grade: this.foundPensioner.level,
      retirementDate: this.foundPensioner.pensionStartDate,
      startPension: this.foundPensioner.monthlyPension,
      currentPension: this.foundPensioner.monthlyPension,
      pensionType: this.foundPensioner.scheme,
      currentPensionDate: this.transactionDate,
      bankNameCode: `${this.foundPensioner.bankName} - ${this.foundPensioner.branchName}`,
      calculationAmount: this.adjustmentForm.get('monthlyPensionAmount')?.value || 0,
      otherCalculationAmount: this.adjustmentForm.get('additionalPayment')?.value || 0,
      newPensionStartDate: this.adjustmentForm.get('paymentFromDate')?.value || '',
      totalCalculationAmount: this.adjustmentForm.get('transactionAmount')?.value || 0,
      taxAmount: this.adjustmentForm.get('tax')?.value || 0,
      newPensionEndDate: this.adjustmentForm.get('paymentToDate')?.value || '',
      statementDate: this.transactionDate,
      newPensionAmount: this.adjustmentForm.get('transactionAmount')?.value || 0,
      statementAmount: this.adjustmentForm.get('transactionAmount')?.value || 0,
      newPensionType: this.adjustmentForm.get('paymentType')?.value || '',
      pensionAdjustmentTransfer: this.adjustmentForm.get('transferFromAccount')?.value || 0,
      particulars: this.adjustmentForm.get('particulars')?.value || '',
      otherAccountPayment: this.adjustmentForm.get('transferFromAccount')?.value || 0,
      directPayment: this.adjustmentForm.get('transactionAmount')?.value || 0
    };
  }

  /* --------------------------- Print Payment Slip ------------------------- */
  
  onPrintSlip(): void {
    // Check only essential fields
    if (!this.foundPensioner) {
      return;
    }

    const paymentType = this.adjustmentForm.get('paymentType')?.value;
    const particulars = this.adjustmentForm.get('particulars')?.value;
    
    if (!paymentType || !particulars) {
      this.adjustmentForm.get('paymentType')?.markAsTouched();
      this.adjustmentForm.get('particulars')?.markAsTouched();
      return;
    }

    // Generate payment slip data
    this.paymentSlipData = this.generatePaymentSlipData();
    this.showPaymentSlip = true;

    // Wait for the component to render, then print
    setTimeout(() => {
      window.print();
    }, 500);
  }

  /* ----------------------------- Hide Payment Slip ------------------------------- */
  
  hidePaymentSlip(): void {
    this.showPaymentSlip = false;
    this.paymentSlipData = null;
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.searchForm.reset();
    this.adjustmentForm.reset();
    this.searchPerformed = false;
    this.pensionerFound = false;
    this.foundPensioner = null;
    this.isSearching = false;
    this.isPosting = false;
    this.showPaymentSlip = false;
    this.paymentSlipData = null;
    this.currentTransactionNo = 1368858; // Reset to initial value
  }

  /* ------------------------------ Cancel ---------------------------------- */
  
  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  /* -------------------------- Format Currency ----------------------------- */
  
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 2
    }).format(amount);
  }
}
