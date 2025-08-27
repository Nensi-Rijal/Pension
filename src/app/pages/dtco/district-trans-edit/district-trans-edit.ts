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

declare var bootstrap: any; // For Bootstrap modal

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

  interface DistrictReportData {
    districtCode: string;
    districtName: string;
    totalTransactions: number;
    totalPensioners: number;
    approvedTransactions: number;
    pendingTransactions: number;
    totalAmount: number;
    averageAmount: number;
    sampleTransactions: SampleTransaction[];
  }

  interface SampleTransaction {
    transactionId: string;
    pensionerName: string;
    type: string;
    amount: number;
    status: string;
  }

@Component({
  selector   : 'app-district-trans-edit',
  standalone : true,
  imports    : [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './district-trans-edit.html'
})
export class DistrictTransReport {

  /* ------------------------------------------------------------------+
     Reactive Form Definition                                           |
  +-------------------------------------------------------------------*/
  districtTransForm!: FormGroup;

  

  /* ------------------------------------------------------------------+
     Static Data (replace with API calls later)                        |
  +-------------------------------------------------------------------*/
  readonly AVAILABLE_USERS: User[] = [
    { id: 'USR001', name: 'John Doe', role: 'Data Entry Officer' },
    { id: 'USR002', name: 'Jane Smith', role: 'Finance Officer' },
    { id: 'USR003', name: 'Mike Johnson', role: 'Pension Officer' },
    { id: 'USR004', name: 'Sarah Wilson', role: 'Admin Officer' }
  ];

  readonly AVAILABLE_APPROVERS: Approver[] = [
    { id: 'APR001', name: 'Robert Taylor', department: 'Finance Department' },
    { id: 'APR002', name: 'Lisa Anderson', department: 'Pension Department' },
    { id: 'APR003', name: 'Mark Davis', department: 'Administration' },
    { id: 'APR004', name: 'Emily White', department: 'Audit Department' }
  ];

  readonly DISTRICT_REPORT_DATA: DistrictReportData[] = [
    {
      districtCode: 'KATHMANDU',
      districtName: 'Kathmandu',
      totalTransactions: 1250,
      totalPensioners: 850,
      approvedTransactions: 1100,
      pendingTransactions: 150,
      totalAmount: 56250000,
      averageAmount: 45000,
      sampleTransactions: [
        { transactionId: 'TXN001', pensionerName: 'Ram Bahadur Shrestha', type: 'Pension Payment', amount: 45000, status: 'Approved' },
        { transactionId: 'TXN002', pensionerName: 'Sita Kumari Poudel', type: 'Adjustment', amount: 5000, status: 'Pending' },
        { transactionId: 'TXN003', pensionerName: 'Hari Prasad Sharma', type: 'Bonus Payment', amount: 10000, status: 'Approved' }
      ]
    },
    {
      districtCode: 'LALITPUR',
      districtName: 'Lalitpur',
      totalTransactions: 890,
      totalPensioners: 620,
      approvedTransactions: 780,
      pendingTransactions: 110,
      totalAmount: 38900000,
      averageAmount: 43700,
      sampleTransactions: [
        { transactionId: 'TXN004', pensionerName: 'Maya Devi Tamang', type: 'Pension Payment', amount: 38000, status: 'Approved' },
        { transactionId: 'TXN005', pensionerName: 'Gopal Singh Thapa', type: 'Medical Allowance', amount: 8000, status: 'Approved' }
      ]
    },
    {
      districtCode: 'BHAKTAPUR',
      districtName: 'Bhaktapur',
      totalTransactions: 450,
      totalPensioners: 320,
      approvedTransactions: 400,
      pendingTransactions: 50,
      totalAmount: 19800000,
      averageAmount: 44000,
      sampleTransactions: [
        { transactionId: 'TXN006', pensionerName: 'Krishna Bahadur Magar', type: 'Pension Payment', amount: 42000, status: 'Approved' },
        { transactionId: 'TXN007', pensionerName: 'Kamala Devi Shrestha', type: 'Family Pension', amount: 25000, status: 'Pending' }
      ]
    },
    {
      districtCode: 'CHITWAN',
      districtName: 'Chitwan',
      totalTransactions: 680,
      totalPensioners: 480,
      approvedTransactions: 590,
      pendingTransactions: 90,
      totalAmount: 29200000,
      averageAmount: 42900,
      sampleTransactions: [
        { transactionId: 'TXN008', pensionerName: 'Tek Bahadur Gurung', type: 'Pension Payment', amount: 40000, status: 'Approved' },
        { transactionId: 'TXN009', pensionerName: 'Devi Maya Rai', type: 'Adjustment', amount: 3000, status: 'Approved' }
      ]
    },
    {
      districtCode: 'KASKI',
      districtName: 'Kaski (Pokhara)',
      totalTransactions: 920,
      totalPensioners: 650,
      approvedTransactions: 820,
      pendingTransactions: 100,
      totalAmount: 39560000,
      averageAmount: 43000,
      sampleTransactions: [
        { transactionId: 'TXN010', pensionerName: 'Laxmi Devi Poudel', type: 'Pension Payment', amount: 38000, status: 'Approved' },
        { transactionId: 'TXN011', pensionerName: 'Narayan Prasad Sharma', type: 'Bonus Payment', amount: 12000, status: 'Pending' }
      ]
    },
    {
      districtCode: 'MORANG',
      districtName: 'Morang',
      totalTransactions: 750,
      totalPensioners: 520,
      approvedTransactions: 680,
      pendingTransactions: 70,
      totalAmount: 32250000,
      averageAmount: 43000,
      sampleTransactions: [
        { transactionId: 'TXN012', pensionerName: 'Bishnu Kumar Yadav', type: 'Pension Payment', amount: 41000, status: 'Approved' },
        { transactionId: 'TXN013', pensionerName: 'Radha Kumari Jha', type: 'Medical Allowance', amount: 7000, status: 'Approved' }
      ]
    }
  ];

  availableUsers: User[] = this.AVAILABLE_USERS;
  availableApprovers: Approver[] = this.AVAILABLE_APPROVERS;
  districtReportData: DistrictReportData[] = [];
  selectedDistrict: DistrictReportData | null = null;
  showNoResults = false;

  /* ------------------------------------------------------------------+
     UI State Management                                                |
  +-------------------------------------------------------------------*/
  isLoading = false;
  isPrinting = false;
  isExporting = false;
  isProcessing = false;
  postedByAll = true;
  approvedByAll = true;

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
    this.setDefaultDates();
  }

  /* ------------------------------------------------------------------+
     Form Initialization                                                |
  +-------------------------------------------------------------------*/
  private initializeForm(): void {
    this.districtTransForm = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      postedBy: [''],
      postedByAll: [true],
      approvedBy: [''],
      approvedByAll: [true]
    });
  }

  /* ------------------------------------------------------------------+
     Set Default Dates (Nepali Format)                                 |
  +-------------------------------------------------------------------*/
  private setDefaultDates(): void {
    this.districtTransForm.patchValue({
      fromDate: '2082.03.16',
      toDate: '2082.03.16'
    });
  }

  /* ------------------------------------------------------------------+
     Helper: Check if field is invalid and touched                     |
  +-------------------------------------------------------------------*/
  isFieldInvalid(fieldName: string): boolean {
    const control = this.districtTransForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ------------------------------------------------------------------+
     Handle Posted By All Checkbox                                     |
  +-------------------------------------------------------------------*/
  onPostedByAllChange(): void {
    this.postedByAll = this.districtTransForm.get('postedByAll')?.value;
    if (this.postedByAll) {
      this.districtTransForm.patchValue({ postedBy: '' });
    }
  }

  /* ------------------------------------------------------------------+
     Handle Approved By All Checkbox                                   |
  +-------------------------------------------------------------------*/
  onApprovedByAllChange(): void {
    this.approvedByAll = this.districtTransForm.get('approvedByAll')?.value;
    if (this.approvedByAll) {
      this.districtTransForm.patchValue({ approvedBy: '' });
    }
  }

  /* ------------------------------------------------------------------+
     Show District Report                                               |
  +-------------------------------------------------------------------*/
  onShowReport(): void {
    if (this.districtTransForm.invalid) return;

    this.isLoading = true;
    this.showNoResults = false;

    // Simulate API call delay
    setTimeout(() => {
      const formData = this.districtTransForm.value;
      
      // For demo, we'll show all district data
      // In real implementation, filter based on form data
      this.districtReportData = [...this.DISTRICT_REPORT_DATA];
      
      this.showNoResults = true;
      this.isLoading = false;
    }, 1000);
  }

  /* ------------------------------------------------------------------+
     Print Report                                                       |
  +-------------------------------------------------------------------*/
  onPrintReport(): void {
    if (this.districtReportData.length === 0) return;

    this.isPrinting = true;
    this.isProcessing = true;

    // Simulate processing delay
    setTimeout(() => {
      const printContent = document.getElementById('districtReportTable');
      if (printContent) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          const formData = this.districtTransForm.value;
          printWindow.document.write(`
            <html>
              <head>
                <title>District Transaction Report</title>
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
                  <h4>District Transaction Report</h4>
                </div>
                <div class="info">
                  <p><strong>Date Range:</strong> ${formData.fromDate} to ${formData.toDate}</p>
                  <p><strong>Generated On:</strong> ${new Date().toLocaleDateString()}</p>
                  <p><strong>Total Districts:</strong> ${this.districtReportData.length}</p>
                </div>
                ${printContent.outerHTML}
                <div class="summary">
                  <p><strong>Summary:</strong></p>
                  <p>Total Districts: ${this.districtReportData.length}</p>
                  <p>Total Transactions: ${this.getTotalTransactions()}</p>
                  <p>Total Pensioners: ${this.getTotalPensioners()}</p>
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
    if (this.districtReportData.length === 0) return;

    this.isExporting = true;
    this.isProcessing = true;

    // Simulate export processing
    setTimeout(() => {
      // Create CSV content
      const headers = ['S.N.', 'District', 'Total Transactions', 'Total Pensioners', 
                      'Approved Transactions', 'Pending Transactions', 'Total Amount', 'Average Amount'];
      
      const csvContent = [
        headers.join(','),
        ...this.districtReportData.map((district, index) => [
          index + 1,
          `"${district.districtName}"`,
          district.totalTransactions,
          district.totalPensioners,
          district.approvedTransactions,
          district.pendingTransactions,
          district.totalAmount,
          district.averageAmount
        ].join(','))
      ].join('\n');

      // Download CSV file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `district-transaction-report-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      window.URL.revokeObjectURL(url);

      console.log('EXPORT DATA:', {
        filters: this.districtTransForm.value,
        recordCount: this.districtReportData.length,
        exportFormat: 'CSV',
        timestamp: new Date().toISOString()
      });

      this.isExporting = false;
      this.isProcessing = false;
      
      alert('District report exported successfully!');
    }, 2000);
  }

  /* ------------------------------------------------------------------+
     View District Details                                              |
  +-------------------------------------------------------------------*/
  onViewDistrictDetails(district: DistrictReportData): void {
    this.selectedDistrict = district;
    
    // Open Bootstrap modal
    const modalElement = document.getElementById('districtDetailsModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  /* ------------------------------------------------------------------+
     Summary Calculations                                               |
  +-------------------------------------------------------------------*/
  getTotalTransactions(): number {
    return this.districtReportData.reduce((total, district) => total + district.totalTransactions, 0);
  }

  getTotalPensioners(): number {
    return this.districtReportData.reduce((total, district) => total + district.totalPensioners, 0);
  }

  getTotalApproved(): number {
    return this.districtReportData.reduce((total, district) => total + district.approvedTransactions, 0);
  }

  getTotalPending(): number {
    return this.districtReportData.reduce((total, district) => total + district.pendingTransactions, 0);
  }

  getTotalAmount(): number {
    return this.districtReportData.reduce((total, district) => total + district.totalAmount, 0);
  }

  getOverallAverage(): number {
    const totalTransactions = this.getTotalTransactions();
    return totalTransactions > 0 ? this.getTotalAmount() / totalTransactions : 0;
  }

  /* ------------------------------------------------------------------+
     Cancel Navigation                                                  |
  +-------------------------------------------------------------------*/
  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
