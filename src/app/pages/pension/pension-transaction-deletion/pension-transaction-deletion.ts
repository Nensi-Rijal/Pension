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

interface PensionTransaction {
  transactionId: string;
  pensionerId: string;
  pensionerName: string;
  pensionAmount: number;
  transactionDate: string;
  transactionType: string;
  bankName: string;
  branchName: string;
  accountNumber: string;
  status: string;
}

@Component({
  selector: 'app-pension-transaction-deletion',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './pension-transaction-deletion.html'
})
export class PensionTransactionDeletion {
  
  /* ---------------------------------- Form --------------------------------- */
  searchForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSearching = false;
  isDeleting = false;
  searchPerformed = false;
  transactionFound = false;
  
  /* ---------------------------- Transaction Data -------------------------- */
  foundTransaction: PensionTransaction | null = null;
  
  // Static data - will be replaced by backend service calls
  readonly MOCK_TRANSACTIONS: PensionTransaction[] = [
    {
      transactionId: 'TXN001',
      pensionerId: 'PEN001',
      pensionerName: 'Ram Bahadur Sharma',
      pensionAmount: 25000,
      transactionDate: '2024-12-15',
      transactionType: 'Monthly Pension',
      bankName: 'Nepal Bank Limited',
      branchName: 'Kathmandu Main Branch',
      accountNumber: '1234567890',
      status: 'COMPLETED'
    },
    {
      transactionId: 'TXN002',
      pensionerId: 'PEN002',
      pensionerName: 'Sita Devi Poudel',
      pensionAmount: 18500,
      transactionDate: '2024-12-14',
      transactionType: 'Bonus Payment',
      bankName: 'Rastriya Banijya Bank',
      branchName: 'Bhaktapur Branch',
      accountNumber: '9876543210',
      status: 'COMPLETED'
    },
    {
      transactionId: 'TXN003',
      pensionerId: 'PEN003',
      pensionerName: 'Krishna Prasad Gautam',
      pensionAmount: 22000,
      transactionDate: '2024-12-13',
      transactionType: 'Monthly Pension',
      bankName: 'Himalayan Bank Limited',
      branchName: 'Thapatali Branch',
      accountNumber: '1122334455',
      status: 'PENDING'
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.searchForm = this.fb.group({
      transactionId: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}\d{3}$/)]]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.searchForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Search Transaction ------------------------- */
  
  onSearch(): void {
    if (this.searchForm.invalid) {
      return;
    }

    this.isSearching = true;
    this.searchPerformed = false;
    this.transactionFound = false;
    this.foundTransaction = null;

    const transactionId = this.searchForm.get('transactionId')?.value;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      // Mock search logic - replace with service call
      const transaction = this.MOCK_TRANSACTIONS.find(
        t => t.transactionId === transactionId
      );

      this.searchPerformed = true;
      this.isSearching = false;

      if (transaction) {
        this.transactionFound = true;
        this.foundTransaction = transaction;
      } else {
        this.transactionFound = false;
        this.foundTransaction = null;
      }
    }, 1500);
  }

  /* -------------------------- Delete Transaction -------------------------- */
  
  onDelete(): void {
    if (!this.foundTransaction) {
      return;
    }

    this.isDeleting = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      console.log('Deleting transaction:', this.foundTransaction?.transactionId);
      this.isDeleting = false;
      
      // Reset form after successful deletion
      this.resetForm();
      
      // TODO: Show success message and navigate
      // this.router.navigate(['/dashboard']);
    }, 1500);
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.searchForm.reset();
    this.searchPerformed = false;
    this.transactionFound = false;
    this.foundTransaction = null;
    this.isSearching = false;
    this.isDeleting = false;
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

  /* --------------------------- Format Date -------------------------------- */
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
