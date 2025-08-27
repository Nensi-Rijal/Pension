import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface FilterOptions {
  banks: string[];
  pensionerTypes: string[];
  reportTypes: string[];
}

interface PensionerRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankName: string;
  branch: string;
  pensionerType: string;
  monthlyPension: number;
  status: 'Active' | 'Inactive';
  presenceExpired: boolean;
  hasNationalId: boolean;
}

@Component({
  selector: 'app-bankwise-pensioner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './bankwise-pensioner.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class BankwisePensioner implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;
  reportData: PensionerRecord[] = [];
  
  filterOptions: FilterOptions = {
    banks: ['नेपाल बैंक लि.', 'राष्ट्रिय बाणिज्य बैंक लि.', 'निवृत्तभरण व्यवस्थापन कार्यालय'],
    pensionerTypes: ['सबै', 'निजामति', 'प्रहरी र अनुसन्धान', 'शिक्षक', 'नेपाली सेना', 'प्रकार नखुलेको', 'अन्य'],
    reportTypes: ['Regular', 'Present Expire', 'National ID', 'All', 'No Account No']
  };

  private readonly ALL_PENSIONERS_DB: PensionerRecord[] = [
    { pensionerId: 'PID001', pensionerName: 'Ram Bahadur Shrestha', accountNo: '1234567890', bankName: 'नेपाल बैंक लि.', branch: 'Kathmandu', pensionerType: 'निजामति', monthlyPension: 45000, status: 'Active', presenceExpired: false, hasNationalId: true },
    { pensionerId: 'PID002', pensionerName: 'Sita Kumari Poudel', accountNo: '0987654321', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', branch: 'Lalitpur', pensionerType: 'शिक्षक', monthlyPension: 38000, status: 'Active', presenceExpired: true, hasNationalId: false },
    { pensionerId: 'PID003', pensionerName: 'Hari Prasad Oli', accountNo: '5555555555', bankName: 'नेपाल बैंक लि.', branch: 'Kathmandu', pensionerType: 'निजामति', monthlyPension: 52000, status: 'Inactive', presenceExpired: false, hasNationalId: true },
    { pensionerId: 'PID004', pensionerName: 'Gita Thapa', accountNo: '', bankName: 'राष्ट्रिय बाणिज्य बैंक लि.', branch: 'Pokhara', pensionerType: 'प्रहरी र अनुसन्धान', monthlyPension: 41000, status: 'Active', presenceExpired: false, hasNationalId: true },
    { pensionerId: 'PID005', pensionerName: 'Manish Gurung', accountNo: '1112223334', bankName: 'नेपाल बैंक लि.', branch: 'Pokhara', pensionerType: 'नेपाली सेना', monthlyPension: 35000, status: 'Active', presenceExpired: true, hasNationalId: false },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      bank: [this.filterOptions.banks[0], Validators.required],
      branch: [''],
      pensionerType: [this.filterOptions.pensionerTypes[0], Validators.required],
      reportType: [this.filterOptions.reportTypes[0], Validators.required],
    });
  }

  onShow(): void {
    if (this.reportForm.invalid) return;

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { bank, branch, pensionerType, reportType } = this.reportForm.value;
      
      this.reportData = this.ALL_PENSIONERS_DB.filter(p => {
        const bankMatch = p.bankName === bank;
        const branchMatch = !branch || p.branch.toLowerCase().includes(branch.toLowerCase());
        const pensionerTypeMatch = pensionerType === 'सबै' || p.pensionerType === pensionerType;
        
        let reportTypeMatch = false;
        switch(reportType) {
            case 'Regular': reportTypeMatch = p.status === 'Active'; break;
            case 'Present Expire': reportTypeMatch = p.presenceExpired; break;
            case 'National ID': reportTypeMatch = p.hasNationalId; break;
            case 'No Account No': reportTypeMatch = !p.accountNo; break;
            case 'All': default: reportTypeMatch = true; break;
        }
        return bankMatch && branchMatch && pensionerTypeMatch && reportTypeMatch;
      });

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  // --- NEW DOWNLOAD FUNCTIONALITY ---
  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data is available to download. Please "Show" a report first.');
      return;
    }
    
    // Define the headers for the CSV file
    const headers = [
      "Pensioner ID", "Name", "Account No", "Bank Name", "Branch", 
      "Pensioner Type", "Monthly Pension", "Status", "Presence Expired", "Has National ID"
    ].join(',');
    
    // Convert the data array to CSV rows
    const rows = this.reportData.map(record => 
      [
        record.pensionerId,
        `"${record.pensionerName}"`, // Enclose names in quotes
        record.accountNo,
        `"${record.bankName}"`,
        `"${record.branch}"`,
        `"${record.pensionerType}"`,
        record.monthlyPension,
        record.status,
        record.presenceExpired,
        record.hasNationalId
      ].join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    
    // Create a Blob and trigger the download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `bankwise_pensioner_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}