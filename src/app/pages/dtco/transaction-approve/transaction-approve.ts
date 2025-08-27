import { CommonModule } from '@angular/common';
import { Component }    from '@angular/core';
import { Router }       from '@angular/router';
import { FormsModule }  from '@angular/forms';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup
} from '@angular/forms';

declare var bootstrap: any; // For Bootstrap modal

/* ------------------------------------------------------------------+
     Data Interface                                                     |
  +-------------------------------------------------------------------*/
  interface Transaction {
    transactionId: string;
    pensionId: string;
    pensionerName: string;
    pensionerNameNep: string;
    transactionType: string;
    amount: number;
    date: Date;
    status: 'Pending' | 'Approved' | 'Rejected';
    description: string;
    createdBy: string;
  }

@Component({
  selector   : 'app-transaction-approve',
  standalone : true,
  imports    : [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './transaction-approve.html'
})
export class TransactionApprove {

  /* ------------------------------------------------------------------+
     Reactive Form Definition                                           |
  +-------------------------------------------------------------------*/
  transactionApproveForm!: FormGroup;

  

  /* ------------------------------------------------------------------+
     Static Data (replace with API calls later)                        |
  +-------------------------------------------------------------------*/
  readonly ALL_TRANSACTIONS: Transaction[] = [
    {
      transactionId: 'TXN001',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Shrestha',
      pensionerNameNep: 'राम बहादुर श्रेष्ठ',
      transactionType: 'Pension Payment',
      amount: 45000,
      date: new Date('2024-07-09'),
      status: 'Pending',
      description: 'Monthly pension payment for July 2024',
      createdBy: 'John Doe'
    },
    {
      transactionId: 'TXN002',
      pensionId: 'PEN002',
      pensionerName: 'Sita Kumari Poudel',
      pensionerNameNep: 'सीता कुमारी पौडेल',
      transactionType: 'Adjustment',
      amount: 5000,
      date: new Date('2024-07-09'),
      status: 'Pending',
      description: 'Pension amount adjustment due to policy change',
      createdBy: 'Jane Smith'
    },
    {
      transactionId: 'TXN003',
      pensionId: 'PEN003',
      pensionerName: 'Hari Prasad Sharma',
      pensionerNameNep: 'हरि प्रसाद शर्मा',
      transactionType: 'Bonus Payment',
      amount: 10000,
      date: new Date('2024-07-08'),
      status: 'Approved',
      description: 'Festival bonus payment',
      createdBy: 'Admin User'
    },
    {
      transactionId: 'TXN004',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Shrestha',
      pensionerNameNep: 'राम बहादुर श्रेष्ठ',
      transactionType: 'Medical Allowance',
      amount: 8000,
      date: new Date('2024-07-07'),
      status: 'Pending',
      description: 'Medical allowance for treatment expenses',
      createdBy: 'Medical Officer'
    },
    {
      transactionId: 'TXN005',
      pensionId: 'PEN004',
      pensionerName: 'Maya Devi Tamang',
      pensionerNameNep: 'माया देवी तामाङ',
      transactionType: 'Pension Payment',
      amount: 38000,
      date: new Date('2024-07-06'),
      status: 'Rejected',
      description: 'Monthly pension payment - documentation incomplete',
      createdBy: 'Finance Officer'
    }
  ];

  transactionsList: Transaction[] = [];
  selectedTransaction: Transaction | null = null;
  selectedFilter: 'today' | 'all' = 'today';
  showNoResults = false;
  approvalRemarks = '';

  /* ------------------------------------------------------------------+
     UI State Management                                                |
  +-------------------------------------------------------------------*/
  isLoading = false;
  isProcessing = false;
  isApproving = false;
  isRejecting = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  /* ------------------------------------------------------------------+
     Form Initialization                                                |
  +-------------------------------------------------------------------*/
  private initializeForm(): void {
    this.transactionApproveForm = this.fb.group({
      pensionId: ['']
    });
  }

  /* ------------------------------------------------------------------+
     Set Filter (Today/All)                                            |
  +-------------------------------------------------------------------*/
  setFilter(filter: 'today' | 'all'): void {
    this.selectedFilter = filter;
    this.showNoResults = false;
  }

  /* ------------------------------------------------------------------+
     Show Transactions                                                  |
  +-------------------------------------------------------------------*/
  onShowTransactions(): void {
    this.isLoading = true;
    this.showNoResults = false;

    // Simulate API call delay
    setTimeout(() => {
      const pensionId = this.transactionApproveForm.get('pensionId')?.value?.trim();
      let filteredTransactions = [...this.ALL_TRANSACTIONS];

      // Filter by pension ID if provided
      if (pensionId) {
        filteredTransactions = filteredTransactions.filter(transaction =>
          transaction.pensionId.toLowerCase().includes(pensionId.toLowerCase())
        );
      }

      // Filter by date
      if (this.selectedFilter === 'today') {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        filteredTransactions = filteredTransactions.filter(transaction => {
          const transactionDate = new Date(transaction.date);
          transactionDate.setHours(0, 0, 0, 0);
          return transactionDate.getTime() === today.getTime();
        });
      }

      this.transactionsList = filteredTransactions;
      this.showNoResults = true;
      this.isLoading = false;
    }, 1000);
  }

  /* ------------------------------------------------------------------+
     Clear search when pension ID changes                              |
  +-------------------------------------------------------------------*/
  onPensionIdChange(): void {
    this.showNoResults = false;
    this.transactionsList = [];
  }

  /* ------------------------------------------------------------------+
     View Transaction Details                                           |
  +-------------------------------------------------------------------*/
  onViewTransaction(transaction: Transaction): void {
    this.selectedTransaction = transaction;
    this.approvalRemarks = '';
    
    // Open Bootstrap modal
    const modalElement = document.getElementById('transactionModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  /* ------------------------------------------------------------------+
     Approve Transaction (from table)                                  |
  +-------------------------------------------------------------------*/
  onApproveTransaction(transaction: Transaction): void {
    if (transaction.status !== 'Pending') return;

    const confirmed = confirm(
      `Are you sure you want to approve transaction ${transaction.transactionId}?`
    );

    if (!confirmed) return;

    this.processApproval(transaction, 'Approved', '');
  }

  /* ------------------------------------------------------------------+
     Reject Transaction (from table)                                   |
  +-------------------------------------------------------------------*/
  onRejectTransaction(transaction: Transaction): void {
    if (transaction.status !== 'Pending') return;

    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;

    this.processApproval(transaction, 'Rejected', reason);
  }

  /* ------------------------------------------------------------------+
     Approve Transaction (from modal)                                  |
  +-------------------------------------------------------------------*/
  onApproveFromModal(): void {
    if (!this.selectedTransaction) return;

    this.isApproving = true;
    this.isProcessing = true;

    setTimeout(() => {
      this.processApproval(this.selectedTransaction!, 'Approved', this.approvalRemarks);
      this.closeModal();
      this.isApproving = false;
      this.isProcessing = false;
    }, 1500);
  }

  /* ------------------------------------------------------------------+
     Reject Transaction (from modal)                                   |
  +-------------------------------------------------------------------*/
  onRejectFromModal(): void {
    if (!this.selectedTransaction) return;

    if (!this.approvalRemarks.trim()) {
      alert('Please enter rejection remarks');
      return;
    }

    this.isRejecting = true;
    this.isProcessing = true;

    setTimeout(() => {
      this.processApproval(this.selectedTransaction!, 'Rejected', this.approvalRemarks);
      this.closeModal();
      this.isRejecting = false;
      this.isProcessing = false;
    }, 1500);
  }

  /* ------------------------------------------------------------------+
     Process Approval/Rejection                                        |
  +-------------------------------------------------------------------*/
  private processApproval(transaction: Transaction, status: 'Approved' | 'Rejected', remarks: string): void {
    // Find and update transaction in the list
    const index = this.transactionsList.findIndex(t => t.transactionId === transaction.transactionId);
    if (index !== -1) {
      this.transactionsList[index].status = status;
    }

    // Also update in the main array
    const mainIndex = this.ALL_TRANSACTIONS.findIndex(t => t.transactionId === transaction.transactionId);
    if (mainIndex !== -1) {
      this.ALL_TRANSACTIONS[mainIndex].status = status;
    }

    console.log('TRANSACTION APPROVAL:', {
      transactionId: transaction.transactionId,
      action: status,
      remarks: remarks,
      approvedBy: 'Current User', // Replace with actual user
      timestamp: new Date().toISOString()
    });

    // TODO: Replace with actual API call
    // this.transactionService.updateTransactionStatus(transaction.transactionId, status, remarks).subscribe(...)

    alert(`Transaction ${transaction.transactionId} has been ${status.toLowerCase()} successfully!`);
  }

  /* ------------------------------------------------------------------+
     Close Modal                                                        |
  +-------------------------------------------------------------------*/
  private closeModal(): void {
    const modalElement = document.getElementById('transactionModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  /* ------------------------------------------------------------------+
     Cancel Navigation                                                  |
  +-------------------------------------------------------------------*/
  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
