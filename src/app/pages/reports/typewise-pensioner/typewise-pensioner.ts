import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface FilterOptions {
  pensionerTypes: string[];
  statuses: string[];
}

interface PensionerRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankName: string;
  pensionerType: string;
  monthlyPension: number;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-typewise-pensioner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './typewise-pensioner.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class TypewisePensioner implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: PensionerRecord[] = [];
  filterOptions: FilterOptions = {
    pensionerTypes: ['सबै', 'निजामति', 'प्रहरी र अनुसन्धान', 'शिक्षक', 'नेपाली सेना', 'प्रकार नखुलेको', 'अन्य'],
    statuses: ['सबै', 'Active', 'Inactive']
  };

  private readonly ALL_PENSIONERS_DB: PensionerRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', accountNo: '1234567890', bankName: 'नेपाल बैंक लि.', pensionerType: 'निजामति', monthlyPension: 45000, status: 'Active' },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', accountNo: '0987654321', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', pensionerType: 'शिक्षक', monthlyPension: 38000, status: 'Active' },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', accountNo: '5555555555', bankName: 'नेपाल बैंक लि.', pensionerType: 'निजामति', monthlyPension: 52000, status: 'Inactive' },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', accountNo: '1122334455', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', pensionerType: 'प्रहरी र अनुसन्धान', monthlyPension: 41000, status: 'Active' },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', accountNo: '1112223334', bankName: 'नेपाल बैंक लि.', pensionerType: 'नेपाली सेना', monthlyPension: 35000, status: 'Active' },
    { pensionerId: 'PID006', pensionerName: 'Bishnu Maya Rai', accountNo: '4455667788', bankName: 'निवृत्तभरण व्यवस्थापन कार्यालय', pensionerType: 'शिक्षक', monthlyPension: 39000, status: 'Inactive' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      pensionerType: [this.filterOptions.pensionerTypes[0], Validators.required],
      status: [this.filterOptions.statuses[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { pensionerType, status } = this.reportForm.value;
      
      this.reportData = this.ALL_PENSIONERS_DB.filter(p => {
        const typeMatch = pensionerType === 'सबै' || p.pensionerType === pensionerType;
        const statusMatch = status === 'सबै' || p.status === status;
        return typeMatch && statusMatch;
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
    
    const headers = ["Pensioner ID", "Name", "Account No", "Bank", "Monthly Pension", "Status"].join(',');
    
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`,
        record.accountNo,
        `"${record.bankName}"`,
        record.monthlyPension,
        record.status
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `typewise_pensioner_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}