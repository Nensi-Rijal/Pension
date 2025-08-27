import { CommonModule } from '@angular/common';
import { Component }    from '@angular/core';
import { Router }       from '@angular/router';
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
  interface User {
    id: string;
    name: string;
    role: string;
  }

  interface Approver {
    id: string;
    name: string;
    department: string;
  }

  interface Transaction {
    transactionId: string;
    pensionId: string;
    pensionerName: string;
    pensionerNameNep: string;
    transactionType: string;
    amount: number;
    date: Date;
    postedBy: string;
    postedDate: Date;
    approvedBy?: string;
    approvedDate?: Date;
    status: 'Pending' | 'Approved' | 'Rejected';
  }


@Component({
  selector   : 'app-daily-transaction-list',
  standalone : true,
  imports    : [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './daily-transaction-list.html'
})
export class DailyTransactionList {

  /* ------------------------------------------------------------------+
     Reactive Form Definition                                           |
  +-------------------------------------------------------------------*/
  dailyTransactionForm!: FormGroup;

 
  /* ------------------------------------------------------------------+
     Static Data (replace with API calls later)                        |
  +-------------------------------------------------------------------*/
  readonly AVAILABLE_USERS: User[] = [
    { id: 'USR001', name: 'John Doe', role: 'Data Entry Officer' },
    { id: 'USR002', name: 'Jane Smith', role: 'Finance Officer' },
    { id: 'USR003', name: 'Mike Johnson', role: 'Pension Officer' },
    { id: 'USR004', name: 'Sarah Wilson', role: 'Admin Officer' },
    { id: 'USR005', name: 'David Brown', role: 'Clerk' }
  ];

  readonly AVAILABLE_APPROVERS: Approver[] = [
    { id: 'APR001', name: 'Robert Taylor', department: 'Finance Department' },
    { id: 'APR002', name: 'Lisa Anderson', department: 'Pension Department' },
    { id: 'APR003', name: 'Mark Davis', department: 'Administration' },
    { id: 'APR004', name: 'Emily White', department: 'Audit Department' }
  ];

  readonly ALL_TRANSACTIONS: Transaction[] = [
    {
      transactionId: 'TXN001',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Shrestha',
      pensionerNameNep: 'राम बहादुर श्रेष्ठ',
      transactionType: 'Pension Payment',
      amount: 45000,
      date: new Date('2024-07-09'),
      postedBy: 'John Doe',
      postedDate: new Date('2024-07-09 09:30:00'),
      approvedBy: 'Robert Taylor',
      approvedDate: new Date('2024-07-09 14:15:00'),
      status: 'Approved'
    },
    {
      transactionId: 'TXN002',
      pensionId: 'PEN002',
      pensionerName: 'Sita Kumari Poudel',
      pensionerNameNep: 'सीता कुमारी पौडेल',
      transactionType: 'Adjustment',
      amount: 5000,
      date: new Date('2024-07-09'),
      postedBy: 'Jane Smith',
      postedDate: new Date('2024-07-09 10:45:00'),
      status: 'Pending'
    },
    {
      transactionId: 'TXN003',
      pensionId: 'PEN003',
      pensionerName: 'Hari Prasad Sharma',
      pensionerNameNep: 'हरि प्रसाद शर्मा',
      transactionType: 'Bonus Payment',
      amount: 10000,
      date: new Date('2024-07-08'),
      postedBy: 'Mike Johnson',
      postedDate: new Date('2024-07-08 11:20:00'),
      approvedBy: 'Lisa Anderson',
      approvedDate: new Date('2024-07-08 16:30:00'),
      status: 'Approved'
    },
    {
      transactionId: 'TXN004',
      pensionId: 'PEN001',
      pensionerName: 'Ram Bahadur Shrestha',
      pensionerNameNep: 'राम बहादुर श्रेष्ठ',
      transactionType: 'Medical Allowance',
      amount: 8000,
      date: new Date('2024-07-07'),
      postedBy: 'Sarah Wilson',
      postedDate: new Date('2024-07-07 13:15:00'),
      status: 'Pending'
    },
    {
      transactionId: 'TXN005',
      pensionId: 'PEN004',
      pensionerName: 'Maya Devi Tamang',
      pensionerNameNep: 'माया देवी तामाङ',
      transactionType: 'Pension Payment',
      amount: 38000,
      date: new Date('2024-07-06'),
      postedBy: 'David Brown',
      postedDate: new Date('2024-07-06 14:45:00'),
      approvedBy: 'Mark Davis',
      approvedDate: new Date('2024-07-06 17:20:00'),
      status: 'Approved'
    }
  ];

  availableUsers: User[] = this.AVAILABLE_USERS;
  availableApprovers: Approver[] = this.AVAILABLE_APPROVERS;
  transactionsList: Transaction[] = [];
  showNoResults = false;

  /* ------------------------------------------------------------------+
     UI State Management                                                |
  +-------------------------------------------------------------------*/
  isLoading = false;
  isPrinting = false;
  isExporting = false;
  isProcessing = false;
  postedByAll = false;
  approvedByAll = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
    this.setDefaultDates();
  }

  /* ------------------------------------------------------------------+
     Form Initialization                                                |
  +-------------------------------------------------------------------*/
  private initializeForm(): void {
    this.dailyTransactionForm = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      postedBy: [''],
      postedByAll: [false],
      approvedBy: [''],
      approvedByAll: [false]
    });
  }

  /* ------------------------------------------------------------------+
     Set Default Dates (Today)                                         |
  +-------------------------------------------------------------------*/
  private setDefaultDates(): void {
    const today = new Date().toISOString().split('T')[0];
    this.dailyTransactionForm.patchValue({
      fromDate: today,
      toDate: today
    });
  }

  /* ------------------------------------------------------------------+
     Helper: Check if field is invalid and touched                     |
  +-------------------------------------------------------------------*/
  isFieldInvalid(fieldName: string): boolean {
    const control = this.dailyTransactionForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ------------------------------------------------------------------+
     Handle Posted By All Checkbox                                     |
  +-------------------------------------------------------------------*/
  onPostedByAllChange(): void {
    this.postedByAll = this.dailyTransactionForm.get('postedByAll')?.value;
    if (this.postedByAll) {
      this.dailyTransactionForm.patchValue({ postedBy: '' });
    }
  }

  /* ------------------------------------------------------------------+
     Handle Approved By All Checkbox                                   |
  +-------------------------------------------------------------------*/
  onApprovedByAllChange(): void {
    this.approvedByAll = this.dailyTransactionForm.get('approvedByAll')?.value;
    if (this.approvedByAll) {
      this.dailyTransactionForm.patchValue({ approvedBy: '' });
    }
  }

  /* ------------------------------------------------------------------+
     Show Transactions                                                  |
  +-------------------------------------------------------------------*/
  onShowTransactions(): void {
    if (this.dailyTransactionForm.invalid) return;

    this.isLoading = true;
    this.showNoResults = false;

    // Simulate API call delay
    setTimeout(() => {
      const formData = this.dailyTransactionForm.value;
      let filteredTransactions = [...this.ALL_TRANSACTIONS];

      // Filter by date range
      const fromDate = new Date(formData.fromDate);
      const toDate = new Date(formData.toDate);
      toDate.setHours(23, 59, 59, 999); // Include full day

      filteredTransactions = filteredTransactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        return transactionDate >= fromDate && transactionDate <= toDate;
      });

      // Filter by posted by
      if (!formData.postedByAll && formData.postedBy) {
        const selectedUser = this.availableUsers.find(user => user.id === formData.postedBy);
        if (selectedUser) {
          filteredTransactions = filteredTransactions.filter(transaction =>
            transaction.postedBy === selectedUser.name
          );
        }
      }

      // Filter by approved by
      if (!formData.approvedByAll && formData.approvedBy) {
        const selectedApprover = this.availableApprovers.find(approver => approver.id === formData.approvedBy);
        if (selectedApprover) {
          filteredTransactions = filteredTransactions.filter(transaction =>
            transaction.approvedBy === selectedApprover.name
          );
        }
      }

      this.transactionsList = filteredTransactions;
      this.showNoResults = true;
      this.isLoading = false;
    }, 1000);
  }

  /* ------------------------------------------------------------------+
     Print Report                                                       |
  +-------------------------------------------------------------------*/
  onPrintReport(): void {
    if (this.transactionsList.length === 0) return;

    this.isPrinting = true;
    this.isProcessing = true;

    // Simulate processing delay
    setTimeout(() => {
      const printContent = document.getElementById('transactionTable');
      if (printContent) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          const formData = this.dailyTransactionForm.value;
          printWindow.document.write(`
            <html>
              <head>
                <title>Daily Transaction Report</title>
                <style>
                  body { font-family: Arial, sans-serif; font-size: 12px; margin: 20px; }
                  .header { text-align: center; margin-bottom: 20px; }
                  .header h2 { margin: 5px 0; }
                  .info { margin-bottom: 20px; }
                  .info p { margin: 3px 0; }
                  table { width: 100%; border-collapse: collapse; }
                  th, td { border: 1px solid #000; padding: 6px; font-size: 10px; }
                  th { background-color: #f0f0f0; font-weight: bold; }
                  .text-center { text-align: center; }
                  .summary { margin-top: 20px; }
                </style>
              </head>
              <body>
                <div class="header">
                  <h2>नेपाल सरकार</h2>
                  <h3>अर्थ मन्त्रालय</h3>
                  <h3>महालेखा नियन्त्रक कार्यालय</h3>
                  <h4>Daily Transaction Report</h4>
                </div>
                <div class="info">
                  <p><strong>Date Range:</strong> ${formData.fromDate} to ${formData.toDate}</p>
                  <p><strong>Generated On:</strong> ${new Date().toLocaleDateString()}</p>
                  <p><strong>Total Records:</strong> ${this.transactionsList.length}</p>
                </div>
                ${printContent.outerHTML}
                <div class="summary">
                  <p><strong>Summary:</strong></p>
                  <p>Total Transactions: ${this.transactionsList.length}</p>
                  <p>Approved: ${this.getApprovedCount()}</p>
                  <p>Pending: ${this.getPendingCount()}</p>
                  <p>Total Amount: ${this.getTotalAmount().toLocaleString('en-NP', { style: 'currency', currency: 'NPR' })}</p>
                </div>
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.print();
          printWindow.close();
        }
      }

      this.isPrinting = false;
      this.isProcessing = false;
    }, 1500);
  }

  /* ------------------------------------------------------------------+
     Export Report                                                      |
  +-------------------------------------------------------------------*/
  onExportReport(): void {
    if (this.transactionsList.length === 0) return;

    this.isExporting = true;
    this.isProcessing = true;

    // Simulate export processing
    setTimeout(() => {
      // Create CSV content
      const headers = ['S.N.', 'Date', 'Transaction ID', 'Pension ID', 'Pensioner Name', 
                      'Transaction Type', 'Amount', 'Posted By', 'Posted Date', 'Approved By', 
                      'Approved Date', 'Status'];
      
      const csvContent = [
        headers.join(','),
        ...this.transactionsList.map((transaction, index) => [
          index + 1,
          transaction.date.toLocaleDateString(),
          transaction.transactionId,
          transaction.pensionId,
          `"${transaction.pensionerName}"`,
          `"${transaction.transactionType}"`,
          transaction.amount,
          `"${transaction.postedBy}"`,
          transaction.postedDate.toLocaleString(),
          transaction.approvedBy ? `"${transaction.approvedBy}"` : '',
          transaction.approvedDate ? transaction.approvedDate.toLocaleString() : '',
          transaction.status
        ].join(','))
      ].join('\n');

      // Download CSV file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `daily-transaction-report-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      window.URL.revokeObjectURL(url);

      console.log('EXPORT DATA:', {
        filters: this.dailyTransactionForm.value,
        recordCount: this.transactionsList.length,
        exportFormat: 'CSV',
        timestamp: new Date().toISOString()
      });

      // TODO: Replace with actual API call
      // this.reportService.exportTransactions(this.dailyTransactionForm.value).subscribe(...)

      this.isExporting = false;
      this.isProcessing = false;
      
      alert('Report exported successfully!');
    }, 2000);
  }

  /* ------------------------------------------------------------------+
     Summary Calculations                                               |
  +-------------------------------------------------------------------*/
  getApprovedCount(): number {
    return this.transactionsList.filter(t => t.status === 'Approved').length;
  }

  getPendingCount(): number {
    return this.transactionsList.filter(t => t.status === 'Pending').length;
  }

  getTotalAmount(): number {
    return this.transactionsList.reduce((total, transaction) => total + transaction.amount, 0);
  }

  /* ------------------------------------------------------------------+
     Cancel Navigation                                                  |
  +-------------------------------------------------------------------*/
  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
