import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
type PensionerStatus = 'Active' | 'Inactive' | 'Rokka' | 'Tameli';

interface FilterOptions {
  statuses: string[];
}

interface PensionerRecord {
  pensionerId: string;
  pensionerName: string;
  bankName: string;
  pensionerType: string;
  monthlyPension: number;
  status: PensionerStatus;
}

@Component({
  selector: 'app-statuswise-pensioner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './statuswise-pensioner.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class StatuswisePensioner implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: PensionerRecord[] = [];
  filterOptions: FilterOptions = {
    statuses: ['All', 'Active', 'Inactive', 'Rokka', 'Tameli']
  };

  private readonly ALL_PENSIONERS_DB: PensionerRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', bankName: 'नेपाल बैंक लि.', pensionerType: 'निजामति', monthlyPension: 45000, status: 'Active' },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', pensionerType: 'शिक्षक', monthlyPension: 38000, status: 'Active' },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', bankName: 'नेपाल बैंक लि.', pensionerType: 'निजामति', monthlyPension: 52000, status: 'Inactive' },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', pensionerType: 'प्रहरी र अनुसन्धान', monthlyPension: 41000, status: 'Rokka' },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', bankName: 'नेपाल बैंक लि.', pensionerType: 'नेपाली सेना', monthlyPension: 35000, status: 'Active' },
    { pensionerId: 'PID006', pensionerName: 'Bishnu Maya Rai', bankName: 'निवृत्तभरण व्यवस्थापन कार्यालय', pensionerType: 'शिक्षक', monthlyPension: 39000, status: 'Tameli' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      status: [this.filterOptions.statuses[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { status } = this.reportForm.value;
      
      this.reportData = this.ALL_PENSIONERS_DB.filter(p => {
        const statusMatch = status === 'All' || p.status === status;
        return statusMatch;
      });

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  getBadgeClass(status: PensionerStatus): string {
    switch (status) {
      case 'Active': return 'bg-success';
      case 'Inactive': return 'bg-secondary';
      case 'Rokka': return 'bg-warning text-dark';
      case 'Tameli': return 'bg-danger';
      default: return 'bg-light text-dark';
    }
  }

  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data is available to download. Please "Show" a report first.');
      return;
    }
    
    const headers = ["Pensioner ID", "Name", "Bank", "Pensioner Type", "Monthly Pension", "Status"].join(',');
    
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`,
        `"${record.bankName}"`,
        `"${record.pensionerType}"`,
        record.monthlyPension,
        record.status
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `statuswise_pensioner_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}