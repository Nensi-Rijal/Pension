import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface FilterOptions {
  categories: string[];
  statuses: string[];
}

interface PensionerRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankName: string;
  category: 'Officer' | 'Assistant' | 'Teacher' | 'Army' | 'Police';
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-categorywise-pensioner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categorywise-pensioner.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class CategorywisePensioner implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: PensionerRecord[] = [];
  filterOptions: FilterOptions = {
    categories: ['All', 'Officer', 'Assistant', 'Teacher', 'Army', 'Police'],
    statuses: ['All', 'Active', 'Inactive']
  };

  private readonly ALL_PENSIONERS_DB: PensionerRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', accountNo: '1234567890', bankName: 'नेपाल बैंक लि.', category: 'Officer', status: 'Active' },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', accountNo: '0987654321', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', category: 'Teacher', status: 'Active' },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', accountNo: '5555555555', bankName: 'नेपाल बैंक लि.', category: 'Officer', status: 'Inactive' },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', accountNo: '1122334455', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', category: 'Police', status: 'Active' },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', accountNo: '1112223334', bankName: 'नेपाल बैंक लि.', category: 'Army', status: 'Active' },
    { pensionerId: 'PID006', pensionerName: 'Bishnu Maya Rai', accountNo: '4455667788', bankName: 'निवृत्तभरण व्यवस्थापन कार्यालय', category: 'Teacher', status: 'Inactive' },
    { pensionerId: 'PID007', pensionerName: 'Krishna Sharma', accountNo: '2233445566', bankName: 'नेपाल बैंक लि.', category: 'Assistant', status: 'Active' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      category: [this.filterOptions.categories[0], Validators.required],
      status: [this.filterOptions.statuses[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { category, status } = this.reportForm.value;
      
      this.reportData = this.ALL_PENSIONERS_DB.filter(p => {
        const categoryMatch = category === 'All' || p.category === category;
        const statusMatch = status === 'All' || p.status === status;
        return categoryMatch && statusMatch;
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
    
    const headers = ["Pensioner ID", "Name", "Account No", "Bank", "Category", "Status"].join(',');
    
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`,
        record.accountNo,
        `"${record.bankName}"`,
        record.category,
        record.status
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `categorywise_pensioner_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}