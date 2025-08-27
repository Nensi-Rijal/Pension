import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

// --- INTERFACE FOR PENDING PAYMENT DATA ---
interface PendingPayment {
  id: number;
  pensionID: string;
  pensionerName: string;
  transactionDate: string;
  paymentFrom: string;
  paymentTo: string;
  totalPayment: number;
  tax: number;
}

@Component({
  selector: 'app-pension-payment-approve',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './pension-payment-approved.html',
})
export class PensionPaymentApproved implements OnInit {
  // Initialize the control as disabled, matching the default 'All' radio button
  pensionIdControl = new FormControl({ value: '', disabled: true });
  filterType: 'all' | 'id' = 'all';

  isLoading = false;
  showNoDataMessage = false;

  pendingPayments: PendingPayment[] = [];
  
  private readonly ALL_PENDING_PAYMENTS_DB: PendingPayment[] = [
    { id: 101, pensionID: 'PID001', pensionerName: 'Ram Bahadur Shrestha', transactionDate: '2024-07-28', paymentFrom: '2024-04-01', paymentTo: '2024-06-30', totalPayment: 135000, tax: 1350 },
    { id: 102, pensionID: 'PID002', pensionerName: 'Sita Kumari Poudel', transactionDate: '2024-07-28', paymentFrom: '2024-07-01', paymentTo: '2024-07-31', totalPayment: 38000, tax: 380 },
    { id: 103, pensionID: 'PID001', pensionerName: 'Ram Bahadur Shrestha', transactionDate: '2024-07-29', paymentFrom: '2024-07-01', paymentTo: '2024-07-31', totalPayment: 45000, tax: 450 },
  ];

  constructor() {}

  ngOnInit(): void {
    this.onShow();
  }

  // --- THIS IS THE FIX ---
  // This method is called by the (change) event on the radio buttons
  onFilterTypeChange(): void {
    if (this.filterType === 'all') {
      this.pensionIdControl.disable(); // Disable input if 'All' is selected
      this.pensionIdControl.reset();   // Clear its value
    } else {
      this.pensionIdControl.enable();  // Enable input if 'Pension ID' is selected
    }
  }

  onShow(): void {
    this.isLoading = true;
    this.pendingPayments = [];
    this.showNoDataMessage = false;

    setTimeout(() => {
      if (this.filterType === 'all') {
        this.pendingPayments = [...this.ALL_PENDING_PAYMENTS_DB];
      } else {
        const id = this.pensionIdControl.value?.trim();
        if (id) {
          this.pendingPayments = this.ALL_PENDING_PAYMENTS_DB.filter(
            item => item.pensionID.toLowerCase().includes(id.toLowerCase())
          );
        }
      }
      this.showNoDataMessage = this.pendingPayments.length === 0;
      this.isLoading = false;
    }, 800);
  }

  onApprove(id: number): void {
    if (!confirm(`Are you sure you want to approve this payment (ID: ${id})?`)) {
      return;
    }
    console.log(`Approving payment with ID: ${id}`);
    const index = this.ALL_PENDING_PAYMENTS_DB.findIndex(item => item.id === id);
    if (index > -1) {
      this.ALL_PENDING_PAYMENTS_DB.splice(index, 1);
    }
    this.onShow();
    alert('Payment approved successfully!');
  }

  onEdit(id: number): void {
      alert(`Edit functionality for payment ID ${id} would navigate to a detailed transaction edit page.`);
  }
}