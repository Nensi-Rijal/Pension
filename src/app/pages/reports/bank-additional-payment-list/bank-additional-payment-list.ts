import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

interface AdditionalPaymentRecord {
  pensionerId: string;
  pensionerName: string;
  accountNo: string;
  bankCode: string;
  paymentDate: string;
  additionalAmount: number;
  remarks: string;
}

@Component({
  selector: 'app-bank-additional-payment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './bank-additional-payment-list.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class BankAdditionalPaymentList implements OnInit {
  reportForm!: FormGroup;
  isLoading = false;
  reportGenerated = false;
  reportData: AdditionalPaymentRecord[] = [];
  today = new Date(); // Added today property

  private readonly MOCK_PAYMENT_DATA: AdditionalPaymentRecord[] = [
    { 
      pensionerId: 'PID001', 
      pensionerName: 'Ram Bahadur Shrestha', 
      accountNo: '1234567890', 
      bankCode: 'NBL', 
      paymentDate: '2082.04.02', 
      additionalAmount: 5000, 
      remarks: 'Arrears for previous month' 
    },
    { 
      pensionerId: 'PID002', 
      pensionerName: 'Sita Kumari Poudel', 
      accountNo: '0987654321', 
      bankCode: 'RBB', 
      paymentDate: '2082.04.03', 
      additionalAmount: 2500, 
      remarks: 'Festival bonus correction' 
    },
    { 
      pensionerId: 'PID003', 
      pensionerName: 'Hari Prasad Oli', 
      accountNo: '5555555555', 
      bankCode: 'NBL', 
      paymentDate: '2082.04.04', 
      additionalAmount: 7500, 
      remarks: 'Medical allowance' 
    },
    { 
      pensionerId: 'PID004', 
      pensionerName: 'Gita Thapa', 
      accountNo: '1112223334', 
      bankCode: 'NABIL', 
      paymentDate: '2081.12.15', 
      additionalAmount: 3000, 
      remarks: 'Travel expense reimbursement' 
    },
  ];

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      bankCode: ['0', Validators.required],
      fromDate: ['2081.01.01', Validators.required],
      toDate: ['2082.12.31', Validators.required],
    });
  }

  // Added getTotalAmount method
  getTotalAmount(): number {
    return this.reportData.reduce((sum, record) => sum + record.additionalAmount, 0);
  }

  onShow(): void {
    if (this.reportForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { bankCode, fromDate, toDate } = this.reportForm.value;
      
      this.reportData = this.MOCK_PAYMENT_DATA.filter(record => {
        const isBankMatch = bankCode === '0' || record.bankCode === bankCode;
        const recordDate = record.paymentDate;
        const isDateMatch = recordDate >= fromDate && recordDate <= toDate;
        return isBankMatch && isDateMatch;
      });

      this.reportGenerated = true;
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 500);
  }

  onDownload(): void {
    if (!this.reportGenerated || this.reportData.length === 0) {
      alert('No report data available to download.');
      return;
    }
    
    // Create CSV content
    const headers = Object.keys(this.reportData[0]).join(',');
    const rows = this.reportData.map(record => 
      Object.values(record).map(value => 
        typeof value === 'string' ? `"${value}"` : value
      ).join(',')
    ).join('\n');
    
    const csvContent = `${headers}\n${rows}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `additional_payments_${new Date().toISOString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}