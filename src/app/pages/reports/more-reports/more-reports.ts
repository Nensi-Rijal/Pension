import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-more-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe, CurrencyPipe],
  templateUrl: './more-reports.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class MoreReports implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;
  
  reportData: any[] = [];
  reportTypes: string[] = [
    'Monthly Retire Pensioner', 'Yearly Retire Pensioner', 'PMO Daywise Transaction',
    'PMO Monthly Transaction', 'Districtwise Pensioner', 'Districtwise Bank',
    'Schemwise pensioner', 'Postwise pensioner', 'Catagorywise pensioner',
    'Day Book', 'Pension Generate', 'Pension Status'
  ];
  selectedReportType: string = '';

  // --- MOCK DATABASES ---
  private readonly MOCK_RETIREES = [
      { pensionerId: 'PID001', name: 'Ram Shrestha', retireDate: new Date(), office: 'Finance Ministry', pensionType: 'निजामति' },
      { pensionerId: 'PID002', name: 'Sita Poudel', retireDate: new Date(), office: 'Education Dept.', pensionType: 'शिक्षक' }
  ];
  private readonly MOCK_TRANSACTIONS = [
      { tranId: 'T901', pensionerId: 'PID001', amount: 45000, type: 'Credit', remarks: 'Monthly Pension', timestamp: new Date() },
      { tranId: 'T902', pensionerId: 'PID004', amount: -2000, type: 'Debit', remarks: 'Overpayment Correction', timestamp: new Date() }
  ];
  private readonly MOCK_DISTRICT_DATA = [
      { district: 'Kathmandu', bank: 'नेपाल बैंक लि.', count: 1250 },
      { district: 'Lalitpur', bank: 'राष्ट्रिय बाणिज्य बैंक लि.', count: 850 },
      { district: 'Pokhara', bank: 'नेपाल बैंक लि.', count: 975 }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      reportType: [this.reportTypes[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];
    this.selectedReportType = this.reportForm.value.reportType;

    setTimeout(() => {
      // In a real app, you would make an API call based on the selectedReportType.
      // Here, we simulate fetching different data structures.
      switch (this.selectedReportType) {
        case 'Monthly Retire Pensioner':
        case 'Yearly Retire Pensioner':
          this.reportData = this.MOCK_RETIREES;
          break;
        case 'PMO Daywise Transaction':
        case 'PMO Monthly Transaction':
          this.reportData = this.MOCK_TRANSACTIONS;
          break;
        case 'Districtwise Pensioner':
        case 'Districtwise Bank':
           this.reportData = this.MOCK_DISTRICT_DATA;
           break;
        default:
          // Generic data for other report types
          this.reportData = [{ id: 'GEN001', name: `Data for ${this.selectedReportType}`, details: 'Sample detail 1', status: 'Active' }];
          break;
      }

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  onExport(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data is available to export.');
      return;
    }

    let headers: string[] = [];
    let rows: string[] = [];
    const reportType = this.selectedReportType;

    // Dynamically set headers and rows based on the report type
    switch (reportType) {
      case 'Monthly Retire Pensioner':
      case 'Yearly Retire Pensioner':
        headers = ['Pensioner ID', 'Name', 'Retirement Date', 'Office', 'Pension Type'];
        rows = this.reportData.map(d => [d.pensionerId, `"${d.name}"`, d.retireDate.slice(0,10), `"${d.office}"`, `"${d.pensionType}"`].join(','));
        break;
      
      case 'PMO Daywise Transaction':
      case 'PMO Monthly Transaction':
        headers = ['Transaction ID', 'Pensioner ID', 'Amount', 'Type', 'Remarks', 'Timestamp'];
        rows = this.reportData.map(d => [d.tranId, d.pensionerId, d.amount, d.type, `"${d.remarks}"`, d.timestamp].join(','));
        break;

      case 'Districtwise Pensioner':
      case 'Districtwise Bank':
         headers = ['District', 'Bank', 'Pensioner Count'];
         rows = this.reportData.map(d => [`"${d.district}"`, `"${d.bank}"`, d.count].join(','));
         break;

      default:
        headers = Object.keys(this.reportData[0]);
        rows = this.reportData.map(d => Object.values(d).map(val => `"${val}"`).join(','));
        break;
    }
    
    const csvContent = `${headers.join(',')}\n${rows.join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    const filename = `${reportType.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}