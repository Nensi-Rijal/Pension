import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES for the two different views ---
interface PaymentSummary {
  bankName: string; branch: string; pensionerCount: number;
  totalAmount: number; totalTax: number; netAmount: number;
}
interface PaymentDetail {
  pensionerId: string; pensionerName: string; accountNo: string;
  paidAmount: number; tax: number; netAmount: number;
}

@Component({
  selector: 'app-monthly-payment-summary',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './monthly-payment-summary.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class MonthlyPaymentSummary implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: any[] = [];
  filterOptions = {
    banks: ['नेपाल बैंक लि.', 'राष्ट्रिय बाणिज्य बैंक लि.', 'निवृत्तभरण व्यवस्थापन कार्यालय'],
  };
  
  // --- MOCK DATABASES ---
  private readonly MOCK_SUMMARY_DATA: PaymentSummary[] = [
      { bankName: 'नेपाल बैंक लि.', branch: 'Kathmandu', pensionerCount: 2, totalAmount: 97000, totalTax: 970, netAmount: 96030 },
      { bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', branch: 'Lalitpur', pensionerCount: 1, totalAmount: 38000, totalTax: 380, netAmount: 37620 },
  ];
  private readonly MOCK_DETAIL_DATA: PaymentDetail[] = [
      { pensionerId: 'PID001', pensionerName: 'Ram Shrestha', accountNo: '123...890', paidAmount: 45000, tax: 450, netAmount: 44550 },
      { pensionerId: 'PID003', pensionerName: 'Hari Oli', accountNo: '555...555', paidAmount: 52000, tax: 520, netAmount: 51480 },
      { pensionerId: 'PID002', pensionerName: 'Sita Poudel', accountNo: '098...321', paidAmount: 38000, tax: 380, netAmount: 37620 },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      bank: [this.filterOptions.banks[0], Validators.required],
      branch: [''],
      year: [2082, [Validators.required, Validators.min(2000)]],
      month: [4, [Validators.required, Validators.min(1), Validators.max(12)]],
      viewType: ['Summary', Validators.required]
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { bank, branch, viewType } = this.reportForm.value;
      
      // Simulate filtering based on the selected view type
      if (viewType === 'Summary') {
        this.reportData = this.MOCK_SUMMARY_DATA.filter(d => d.bankName === bank);
      } else { // Detail view
        // This is a simplified filter. A real backend would use all parameters.
        const bankFullName = this.MOCK_DETAIL_DATA[0].pensionerId.startsWith('PID001') ? 'नेपाल बैंक लि.' : 'राष्ट्रिय बाणिज्य बैंक लि.';
        this.reportData = this.MOCK_DETAIL_DATA; // Simplified: in a real app, you'd filter this list
      }
      
      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data is available to download.');
      return;
    }

    const viewType = this.reportForm.value.viewType;
    let headers: string[] = [];
    let rows: string[] = [];
    
    if (viewType === 'Summary') {
        headers = ["Bank", "Branch", "Pensioner Count", "Gross Amount", "Tax", "Net Amount"];
        rows = this.reportData.map(d => [ `"${d.bankName}"`, `"${d.branch}"`, d.pensionerCount, d.totalAmount, d.totalTax, d.netAmount ].join(','));
    } else { // Detail
        headers = ["Pensioner ID", "Name", "Account No", "Paid Amount", "Tax", "Net Amount"];
        rows = this.reportData.map(d => [ d.pensionerId, `"${d.pensionerName}"`, d.accountNo, d.paidAmount, d.tax, d.netAmount ].join(','));
    }
    
    const csvContent = `${headers.join(',')}\n${rows.join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    const filename = `monthly_payment_${viewType.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}