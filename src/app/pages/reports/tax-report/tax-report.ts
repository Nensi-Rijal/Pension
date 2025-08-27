import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface FilterOptions {
  banks: string[];
}

interface TaxRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankName: string;
  grossPayment: number;
  taxDeducted: number;
  year: number;
  month: number;
}

@Component({
  selector: 'app-tax-report',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './tax-report.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class TaxReport implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: TaxRecord[] = [];
  totals = { gross: 0, tax: 0, net: 0 };
  filterOptions: FilterOptions = {
    banks: ['All Banks', 'नेपाल बैंक लि.', 'राष्ट्रिय बाणिज्य बैंक लि.', 'निवृत्तभरण व्यवस्थापन कार्यालय'],
  };

  private readonly ALL_TAX_RECORDS_DB: TaxRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', accountNo: '1234567890', bankName: 'नेपाल बैंक लि.', grossPayment: 45000, taxDeducted: 450, year: 2082, month: 4 },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', accountNo: '0987654321', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', grossPayment: 38000, taxDeducted: 380, year: 2082, month: 4 },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', accountNo: '5555555555', bankName: 'नेपाल बैंक लि.', grossPayment: 52000, taxDeducted: 520, year: 2082, month: 4 },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', accountNo: '1122334455', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', grossPayment: 41000, taxDeducted: 410, year: 2082, month: 3 },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', accountNo: '1112223334', bankName: 'नेपाल बैंक लि.', grossPayment: 35000, taxDeducted: 350, year: 2082, month: 4 },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      bank: [this.filterOptions.banks[0], Validators.required],
      year: [2082, Validators.required],
      month: [4, Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];
    this.totals = { gross: 0, tax: 0, net: 0 };

    setTimeout(() => {
      const { bank, year, month } = this.reportForm.value;
      
      this.reportData = this.ALL_TAX_RECORDS_DB.filter(p => {
        const bankMatch = bank === 'All Banks' || p.bankName === bank;
        const yearMatch = p.year === year;
        const monthMatch = p.month === month;
        return bankMatch && yearMatch && monthMatch;
      });

      // Calculate totals
      this.reportData.forEach(record => {
          this.totals.gross += record.grossPayment;
          this.totals.tax += record.taxDeducted;
      });
      this.totals.net = this.totals.gross - this.totals.tax;

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data to download. Please "Show" a report first.');
      return;
    }
    
    const headers = ["Pensioner ID", "Name", "Account No", "Bank", "Gross Payment", "Tax Deducted", "Net Payment"].join(',');
    
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`,
        record.accountNo,
        `"${record.bankName}"`,
        record.grossPayment,
        record.taxDeducted,
        (record.grossPayment - record.taxDeducted)
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `tax_report_${this.reportForm.value.year}_${this.reportForm.value.month}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}