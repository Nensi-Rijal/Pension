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

interface PendingTransaction {
  transactionId: string;
  pensionId: string;
  pensionerName: string;
  transactionType: string;
  amount: number;
  requestDate: string;
  priority: string;
  status: string;
  bankName: string;
  branchName: string;
}

@Component({
  selector: 'app-remaining-approved-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './remaining-approved-list.html'
})
export class RemainingApprovedList {
  
  /* ---------------------------------- Form --------------------------------- */
  filterForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isLoading = false;
  dataLoaded = false;
  
  /* ---------------------------- Transaction Data -------------------------- */
  pendingTransactions: PendingTransaction[] = [];
  filteredTransactions: PendingTransaction[] = [];
  
  // Static data - will be replaced by backend service calls
  readonly MOCK_TRANSACTIONS: PendingTransaction[] = [
    {
      transactionId: 'TXN001',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Sharma',
      transactionType: 'Monthly Pension',
      amount: 25000,
      requestDate: '2025-07-20',
      priority: 'HIGH',
      status: 'PENDING_APPROVAL',
      bankName: 'Nepal Bank Limited',
      branchName: 'Kathmandu Main Branch'
    },
    {
      transactionId: 'TXN002',
      pensionId: 'PEN002',
      pensionerName: 'Sita Devi Poudel',
      transactionType: 'Bonus Payment',
      amount: 18500,
      requestDate: '2025-07-19',
      priority: 'MEDIUM',
      status: 'PENDING_APPROVAL',
      bankName: 'Rastriya Banijya Bank',
      branchName: 'Bhaktapur Branch'
    },
    {
      transactionId: 'TXN003',
      pensionId: 'PEN003',
      pensionerName: 'Krishna Prasad Gautam',
      transactionType: 'Medical Allowance',
      amount: 5000,
      requestDate: '2025-07-18',
      priority: 'LOW',
      status: 'PENDING_APPROVAL',
      bankName: 'Himalayan Bank Limited',
      branchName: 'Thapatali Branch'
    },
    {
      transactionId: 'TXN004',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Sharma',
      transactionType: 'Arrears Payment',
      amount: 12000,
      requestDate: '2025-07-20',
      priority: 'HIGH',
      status: 'PENDING_APPROVAL',
      bankName: 'Nepal Bank Limited',
      branchName: 'Kathmandu Main Branch'
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.filterForm = this.fb.group({
      pensionId: [''],
      dateFilter: ['all'] // 'today' or 'all'
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.filterForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Show Transactions ------------------------- */
  
  onShow(): void {
    this.isLoading = true;
    this.dataLoaded = false;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      const pensionId = this.filterForm.get('pensionId')?.value;
      const dateFilter = this.filterForm.get('dateFilter')?.value;

      let filtered = [...this.MOCK_TRANSACTIONS];

      // Filter by pension ID if provided
      if (pensionId && pensionId.trim()) {
        filtered = filtered.filter(t => 
          t.pensionId.toLowerCase().includes(pensionId.toLowerCase())
        );
      }

      // Filter by date
      if (dateFilter === 'today') {
        const today = new Date().toISOString().split('T')[0];
        filtered = filtered.filter(t => t.requestDate === today);
      }

      this.pendingTransactions = filtered;
      this.filteredTransactions = [...filtered];
      this.dataLoaded = true;
      this.isLoading = false;
    }, 1000);
  }

  /* ----------------------------- Approve Transaction ----------------------------- */
  
  onApprove(transaction: PendingTransaction): void {
    // TODO: Replace with actual backend service call
    console.log('Approving transaction:', transaction.transactionId);
    
    // Remove from pending list after approval
    this.pendingTransactions = this.pendingTransactions.filter(
      t => t.transactionId !== transaction.transactionId
    );
    this.filteredTransactions = this.filteredTransactions.filter(
      t => t.transactionId !== transaction.transactionId
    );
  }

  /* ----------------------------- Reject Transaction ------------------------------ */
  
  onReject(transaction: PendingTransaction): void {
    // TODO: Replace with actual backend service call
    console.log('Rejecting transaction:', transaction.transactionId);
    
    // Remove from pending list after rejection
    this.pendingTransactions = this.pendingTransactions.filter(
      t => t.transactionId !== transaction.transactionId
    );
    this.filteredTransactions = this.filteredTransactions.filter(
      t => t.transactionId !== transaction.transactionId
    );
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.filterForm.reset();
    this.filterForm.get('dateFilter')?.setValue('all');
    this.dataLoaded = false;
    this.pendingTransactions = [];
    this.filteredTransactions = [];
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
      month: 'short',
      day: 'numeric'
    });
  }

  /* -------------------------- Get Priority Class -------------------------- */
  
  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'HIGH': return 'badge bg-danger';
      case 'MEDIUM': return 'badge bg-warning';
      case 'LOW': return 'badge bg-info';
      default: return 'badge bg-secondary';
    }
  }

  /* ------------------------ Get Transaction Type Class ------------------- */
  
  getTransactionTypeClass(type: string): string {
    switch (type) {
      case 'Monthly Pension': return 'text-primary';
      case 'Bonus Payment': return 'text-success';
      case 'Medical Allowance': return 'text-info';
      case 'Arrears Payment': return 'text-warning';
      default: return 'text-secondary';
    }
  }

  /* -------------------------- Track By Function --------------------------- */

trackByTransactionId(index: number, transaction: PendingTransaction): string {
  return transaction.transactionId;
}
}



