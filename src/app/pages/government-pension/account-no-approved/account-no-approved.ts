import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

// --- INTERFACE FOR PENDING APPROVAL DATA ---
interface PendingApproval {
  id: number;
  pensionID: string;
  pensionerName: string;
  newAccountNo: string;
  accountHolderName: string;
  bankName: string;
  openDate: string;
  refNo: string;
}

@Component({
  selector: 'app-account-no-approved',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DatePipe],
  templateUrl: './account-no-approved.html',
})
export class AccountNoApproved implements OnInit {
  pensionIdControl = new FormControl('');
  filterType: 'all' | 'id' = 'all';

  // --- UI STATE ---
  isLoading = false;
  showNoDataMessage = false;

  // --- DATA HOLDERS ---
  pendingApprovals: PendingApproval[] = [];
  
  // --- MOCK DATABASE OF PENDING ITEMS ---
  private readonly ALL_PENDING_DB: PendingApproval[] = [
    { id: 1, pensionID: 'PID001', pensionerName: 'Ram Bahadur Shrestha', newAccountNo: '9988776655443', accountHolderName: 'RAM BAHADUR SHRESTHA', bankName: 'Nabil Bank Ltd.', openDate: '2024-07-20', refNo: 'CH-1234' },
    { id: 2, pensionID: 'PID002', pensionerName: 'Sita Kumari Poudel', newAccountNo: '1122334455667', accountHolderName: 'SITA K POUDEL', bankName: 'Global IME Bank', openDate: '2024-07-19', refNo: 'CH-1235' },
    { id: 3, pensionID: 'PID004', pensionerName: 'Gita Thapa', newAccountNo: '5544332211009', accountHolderName: 'GITA THAPA', bankName: 'Prabhu Bank', openDate: '2024-07-21', refNo: 'CH-1236' },
  ];

  constructor() {}

  ngOnInit(): void {
    // Initially, show all pending items
    this.onShow();
  }

  onShow(): void {
    this.isLoading = true;
    this.pendingApprovals = [];
    this.showNoDataMessage = false;

    // Simulate API call delay
    setTimeout(() => {
      if (this.filterType === 'all') {
        this.pendingApprovals = [...this.ALL_PENDING_DB];
      } else {
        const id = this.pensionIdControl.value?.trim();
        if (id) {
          this.pendingApprovals = this.ALL_PENDING_DB.filter(
            item => item.pensionID.toLowerCase() === id.toLowerCase()
          );
        }
      }
      
      this.showNoDataMessage = this.pendingApprovals.length === 0;
      this.isLoading = false;
    }, 800);
  }

  onApprove(id: number): void {
    if (!confirm(`Are you sure you want to approve this account change?`)) {
      return;
    }

    console.log(`Approving item with ID: ${id}`);
    
    // In a real app, you would send this to a service.
    // For now, we'll just remove it from the list to simulate success.
    const index = this.ALL_PENDING_DB.findIndex(item => item.id === id);
    if (index > -1) {
      this.ALL_PENDING_DB.splice(index, 1);
    }
    
    // Refresh the view to show the updated list
    this.onShow();

    alert('Account approved successfully!');
  }
}