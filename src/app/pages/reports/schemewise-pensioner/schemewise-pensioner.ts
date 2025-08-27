import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface FilterOptions {
  schemes: string[];
  statuses: string[];
}

interface PensionerRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankName: string;
  scheme: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-schemewise-pensioner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './schemewise-pensioner.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class SchemewisePensioner implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: PensionerRecord[] = [];
  filterOptions: FilterOptions = {
    schemes: [
        'सबै',
        'कर्मचारी आफैले पाउने निवृत्तभरण', 'आजिवन पारिवारिक निवृत्तभरण', 'सन्तती बृत्ति र शैक्षिक बृत्ति',
        'असाधारण पारिवारिक निवृत्तभरण', 'अशक्त बृत्ति मात्र', 'सात बर्षे पारिवारिक निवृत्तभरण',
        'सात बर्षे पुरा तलब', 'अदालतको आदेश अनुसार'
        // This can be the full long list from previous components
    ],
    statuses: ['सबै', 'Active', 'Inactive']
  };

  private readonly ALL_PENSIONERS_DB: PensionerRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', accountNo: '1234567890', bankName: 'नेपाल बैंक लि.', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', status: 'Active' },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', accountNo: '0987654321', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', status: 'Active' },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', accountNo: '5555555555', bankName: 'नेपाल बैंक लि.', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', status: 'Inactive' },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', accountNo: '1122334455', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', scheme: 'आजिवन पारिवारिक निवृत्तभरण', status: 'Active' },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', accountNo: '1112223334', bankName: 'नेपाल बैंक लि.', scheme: 'अदालतको आदेश अनुसार', status: 'Active' },
    { pensionerId: 'PID006', pensionerName: 'Bishnu Maya Rai', accountNo: '4455667788', bankName: 'निवृत्तभरण व्यवस्थापन कार्यालय', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', status: 'Inactive' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      pensionScheme: [this.filterOptions.schemes[0], Validators.required],
      status: [this.filterOptions.statuses[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { pensionScheme, status } = this.reportForm.value;
      
      this.reportData = this.ALL_PENSIONERS_DB.filter(p => {
        const schemeMatch = pensionScheme === 'सबै' || p.scheme === pensionScheme;
        const statusMatch = status === 'सबै' || p.status === status;
        return schemeMatch && statusMatch;
      });

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data is available to download. Please "Show" a report first.');
      return;
    }
    
    const headers = ["Pensioner ID", "Name", "Account No", "Bank", "Scheme", "Status"].join(',');
    
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`,
        record.accountNo,
        `"${record.bankName}"`,
        `"${record.scheme}"`,
        record.status
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `schemewise_pensioner_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}