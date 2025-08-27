import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

/* ------------------------------------------------------------------+
   Data Interfaces
+-------------------------------------------------------------------*/
interface Pensioner {
  pensionID: string;
  name: string;
  type: string;
  category: string;
  post: string;
  level: string;
  pensionStartDate: string;
  scheme: string;
  monthlyPension: number;
  bankName: string;
  branch: string;
}

interface Transaction {
  tranID: string;
  pensionerId: string; // Links to the pensioner
  dateFrom: string;
  dateTo: string;
  tranType: 'D' | 'C';
  transactionAmount: number;
  totalAdjustmentAmt: number;
  totalPaymentAmt: number;
  tax: number;
  statementDate: string;
  statementAmount: number;
  transferToGovt: number;
  transferFromAc: number;
  additionalAmount: number;
  age60: boolean;
  age75: boolean;
  age85: boolean;
  newPensionStartDate: string | null;
  newPensionEndDate: string | null;
  newPensionAmount: number | null;
  newScheme: string | null;
  description: string;
}

@Component({
  selector: 'app-transaction-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './transaction-edit.html',
})
export class TransactionEdit {
  transactionForm!: FormGroup;

  /* ------------------------------------------------------------------+
     UI State Management
  +-------------------------------------------------------------------*/
  isFinding = false;
  isUpdating = false;
  isDeleting = false;
  get isProcessing(): boolean {
    return this.isFinding || this.isUpdating || this.isDeleting;
  }

  transactionFound = false;
  transactionNotFound = false;
  
  /* ------------------------------------------------------------------+
     Static Mock Data (replace with API calls)
  +-------------------------------------------------------------------*/
  private readonly PENSIONERS: Pensioner[] = [
    {
      pensionID: 'PID001', name: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer',
      post: 'Section Officer', level: 'Level 7', pensionStartDate: '2020-01-15', scheme: 'CPS',
      monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu'
    },
    {
      pensionID: 'PID002', name: 'Sita Kumari Poudel', type: 'Government', category: 'Teacher',
      post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2019-06-30', scheme: 'OPS',
      monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur'
    }
  ];

  private readonly TRANSACTIONS: Transaction[] = [
    {
      tranID: 'TRN202401', pensionerId: 'PID001', dateFrom: '2024-01-01', dateTo: '2024-01-31', tranType: 'C',
      transactionAmount: 45000, totalAdjustmentAmt: 0, totalPaymentAmt: 45000, tax: 450, statementDate: '2024-02-05',
      statementAmount: 44550, transferToGovt: 0, transferFromAc: 0, additionalAmount: 0, age60: true, age75: false, age85: false,
      newPensionStartDate: null, newPensionEndDate: null, newPensionAmount: null, newScheme: null,
      description: 'Monthly pension for January 2024.'
    },
    {
      tranID: 'TRN202402', pensionerId: 'PID002', dateFrom: '2024-01-01', dateTo: '2024-01-31', tranType: 'C',
      transactionAmount: 38000, totalAdjustmentAmt: -500, totalPaymentAmt: 37500, tax: 375, statementDate: '2024-02-05',
      statementAmount: 37125, transferToGovt: 0, transferFromAc: 0, additionalAmount: 0, age60: false, age75: true, age85: false,
      newPensionStartDate: null, newPensionEndDate: null, newPensionAmount: null, newScheme: null,
      description: 'Pension for Jan 2024 with deduction for overpayment.'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.initializeForm();
    this.transactionForm.disable(); // Disable form until a transaction is found
    this.transactionForm.get('tranID')?.enable();
  }

  private initializeForm(): void {
    this.transactionForm = this.fb.group({
      // Search field
      tranID: ['', Validators.required],

      // Pensioner Info (read-only)
      pensionID: [''], name: [''], type: [''], category: [''], post: [''],
      level: [''], pensionStartDate: [''], scheme: [''], monthlyPension: [''],
      bankName: [''], branch: [''],

      // Transaction Details (editable)
      dateFrom: ['', Validators.required],
      dateTo: ['', Validators.required],
      tranType: ['C', Validators.required],
      transactionAmount: [null, Validators.required],
      totalAdjustmentAmt: [0],
      totalPaymentAmt: [0, Validators.required],
      tax: [0],
      statementDate: [''],
      statementAmount: [0],
      transferToGovt: [0],
      transferFromAc: [0],
      additionalAmount: [0],
      age60: [false], age75: [false], age85: [false],
      newPensionStartDate: [''],
      newPensionEndDate: [''],
      newPensionAmount: [null],
      newScheme: [''],
      description: [''],
    });
  }

  onFindTransaction(): void {
    const tranID = this.transactionForm.get('tranID')?.value?.trim();
    if (!tranID) return;

    this.isFinding = true;
    this.transactionNotFound = false;
    this.resetForm(false); // Reset form but keep TranID

    setTimeout(() => {
      const foundTransaction = this.TRANSACTIONS.find(t => t.tranID.toLowerCase() === tranID.toLowerCase());
      
      if (foundTransaction) {
        const foundPensioner = this.PENSIONERS.find(p => p.pensionID === foundTransaction.pensionerId);
        this.transactionForm.enable();
        this.transactionForm.patchValue({
          ...foundPensioner,
          ...foundTransaction,
        });
        this.transactionFound = true;
      } else {
        this.transactionFound = false;
        this.transactionNotFound = true;
        this.transactionForm.disable();
        this.transactionForm.get('tranID')?.enable();
      }

      this.isFinding = false;
    }, 1200);
  }

  onUpdate(): void {
    if (this.transactionForm.invalid) {
      alert('Form is invalid. Please check all fields.');
      return;
    }

    this.isUpdating = true;
    console.log('UPDATING TRANSACTION:', this.transactionForm.value);

    setTimeout(() => {
      this.isUpdating = false;
      alert('Transaction updated successfully!');
      // Here you would call a service to update the data
      // e.g., this.transactionService.update(this.transactionForm.value).subscribe(...)
    }, 2000);
  }

  onDelete(): void {
    if (!confirm('Are you sure you want to delete this transaction? This action cannot be undone.')) {
        return;
    }

    this.isDeleting = true;
    console.log('DELETING TRANSACTION:', this.transactionForm.get('tranID')?.value);
    
    setTimeout(() => {
      this.isDeleting = false;
      alert('Transaction deleted successfully!');
      this.resetForm(true);
      // Here you would call a service to delete the data
      // e.g., this.transactionService.delete(tranId).subscribe(...)
    }, 1500);
  }

  resetForm(fullReset: boolean): void {
    const tranID = fullReset ? '' : this.transactionForm.get('tranID')?.value;
    this.transactionForm.reset({
      tranID: tranID,
      tranType: 'C',
    });
    this.transactionForm.disable();
    this.transactionForm.get('tranID')?.enable();
    this.transactionFound = false;
    this.transactionNotFound = false;
  }
}