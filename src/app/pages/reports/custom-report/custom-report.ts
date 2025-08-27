import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-custom-report',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-report.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class CustomReport implements OnInit {
  queryForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: any[] = [];
  reportHeaders: string[] = [];
  
  // --- MOCK DATABASE TABLE ---
  // In a real app, the backend would query the actual database.
  // We simulate a flat table that can be queried.
  private readonly MOCK_PENSIONER_TABLE = [
      { p_no: 'PID001', p_name_eng: 'Ram Bahadur Shrestha', p_amount_per_months: 45000, p_status: 'Active', bank_name: 'NBL' },
      { p_no: 'PID002', p_name_eng: 'Sita Kumari Poudel', p_amount_per_months: 38000, p_status: 'Active', bank_name: 'RBB' },
      { p_no: 'PID003', p_name_eng: 'Hari Prasad Oli', p_amount_per_months: 52000, p_status: 'Inactive', bank_name: 'NBL' },
      { p_no: 'PID004', p_name_eng: 'Gita Thapa', p_amount_per_months: 41000, p_status: 'Active', bank_name: 'RBB' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.queryForm = this.fb.group({
      sqlQuery: ['', Validators.required],
    });
  }

  onShow(): void {
    if (this.queryForm.invalid) {
        alert('SQL Query cannot be empty.');
        return;
    }

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];
    this.reportHeaders = [];
    
    const query = this.queryForm.value.sqlQuery;
    console.log("Executing Query:", query);

    // --- BACKEND SIMULATION ---
    setTimeout(() => {
        // This is a highly simplified simulation. A real backend would parse and execute SQL safely.
        // For this demo, we'll just return a pre-defined result based on a keyword.
        if (query.toLowerCase().includes('p_status')) {
            this.reportData = this.MOCK_PENSIONER_TABLE.filter(p => p.p_status === 'Active');
        } else if (query.toLowerCase().includes('bank_name')) {
            this.reportData = this.MOCK_PENSIONER_TABLE.filter(p => p.bank_name === 'NBL');
        } else {
             this.reportData = [...this.MOCK_PENSIONER_TABLE]; // Default to all data
        }
        
        // Dynamically get headers from the first result object
        if (this.reportData.length > 0) {
            this.reportHeaders = Object.keys(this.reportData[0]);
        }

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1500);
  }

  onExport(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No data to export.');
      return;
    }
    
    // Use the dynamically generated headers
    const headers = this.reportHeaders.join(',');
    
    // Map data using the dynamic headers
    const rows = this.reportData.map(row => 
        this.reportHeaders.map(header => {
            const value = row[header];
            // Enclose in quotes if value contains a comma
            return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const filename = `custom_report_${new Date().toISOString().slice(0, 10)}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  onPrint(): void {
      if (!this.reportGenerated || this.reportData.length === 0) {
        alert('No data to print.');
        return;
      }
      // This is a simplified print function. More complex implementations can create a new window with just the table.
      window.print();
  }
}