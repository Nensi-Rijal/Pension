import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

interface PensionerDetails {
  pNo: string; name: string; bankAc: string;
  presenceDate: string; status: string; monthlyPension: number;
}

interface StatementTransaction {
  tranDate: string; particular: string; paid: number; payable: number;
  balance: number; tranId: string; year: number; month: number; remark: string;
  postedBy: string; approvedBy: string; startDate: string; endDate: string;
}

@Component({
  selector: 'app-individual-pensioner-statement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './individual-pensioner-statement.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class IndividualPensionerStatement implements OnInit {
  statementForm!: FormGroup;
  isGenerating = false;
  statementGenerated = false;
  pensionerNotFound = false;
  pensionerDetails: PensionerDetails | null = null;
  statementTransactions: StatementTransaction[] = [];
  totals = { paid: 0, payable: 0 };

  private readonly PENSIONERS_DB: { [key: string]: PensionerDetails } = {
    'PID001': { 
      pNo: 'PID001', 
      name: 'Ram Bahadur Shrestha', 
      bankAc: '1234567890', 
      presenceDate: '2024-07-01', 
      status: 'Active', 
      monthlyPension: 45000 
    },
    'PID002': { 
      pNo: 'PID002', 
      name: 'Sita Kumari Poudel', 
      bankAc: '0987654321', 
      presenceDate: '2024-06-20', 
      status: 'Active', 
      monthlyPension: 38000 
    },
  };

  private readonly TRANSACTIONS_DB: { [key: string]: StatementTransaction[] } = {
    'PID001': [
      { 
        tranDate: '2081.02.15', 
        particular: 'Pension for Baishakh', 
        paid: 45000, 
        payable: 45000, 
        balance: 0, 
        tranId: 'T801', 
        year: 2081, 
        month: 2, 
        remark: '', 
        postedBy: 'user1', 
        approvedBy: 'admin1', 
        startDate: '2081.02.01', 
        endDate: '2081.02.31' 
      },
      { 
        tranDate: '2081.03.15', 
        particular: 'Pension for Jestha', 
        paid: 45000, 
        payable: 45000, 
        balance: 0, 
        tranId: 'T802', 
        year: 2081, 
        month: 3, 
        remark: 'Festival Bonus', 
        postedBy: 'user1', 
        approvedBy: 'admin1', 
        startDate: '2081.03.01', 
        endDate: '2081.03.31' 
      },
      { 
        tranDate: '2082.01.15', 
        particular: 'Pension for Paush', 
        paid: 0, 
        payable: 46500, 
        balance: -46500, 
        tranId: 'T803', 
        year: 2082, 
        month: 1, 
        remark: 'On Hold', 
        postedBy: 'user2', 
        approvedBy: 'admin2', 
        startDate: '2082.01.01', 
        endDate: '2082.01.30' 
      },
      { 
        tranDate: '2082.04.01', 
        particular: 'Arrears Payment', 
        paid: 46500, 
        payable: 0, 
        balance: 0, 
        tranId: 'T804', 
        year: 2082, 
        month: 4, 
        remark: '', 
        postedBy: 'user1', 
        approvedBy: 'admin1', 
        startDate: '2082.01.01', 
        endDate: '2082.01.30' 
      },
    ]
  };

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.statementForm = this.fb.group({
      pattaNo: ['PID001', Validators.required], // Set default to PID001 for testing
      startDate: ['2079.04.01', Validators.required],
      endDate: ['2082.04.04', Validators.required],
    });
  }

  onGenerateStatement(): void {
    if (this.statementForm.invalid) return;

    this.isGenerating = true;
    this.resetStatement();

    setTimeout(() => {
      const { pattaNo } = this.statementForm.value;
      const foundPensioner = this.PENSIONERS_DB[pattaNo];

      if (foundPensioner) {
        this.pensionerDetails = foundPensioner;
        this.statementTransactions = this.TRANSACTIONS_DB[pattaNo] || [];

        this.totals = this.statementTransactions.reduce((acc, curr) => {
          acc.paid += curr.paid;
          acc.payable += curr.payable;
          return acc;
        }, { paid: 0, payable: 0 });

        this.statementGenerated = true;
      } else {
        this.pensionerNotFound = true;
      }
      
      this.isGenerating = false;
      this.cdr.detectChanges();
    }, 500); // Reduced timeout for better UX
  }

  private resetStatement(): void {
    this.statementGenerated = false;
    this.pensionerNotFound = false;
    this.pensionerDetails = null;
    this.statementTransactions = [];
    this.totals = { paid: 0, payable: 0 };
  }
}