import { CommonModule, JsonPipe } from '@angular/common';
import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';
import { Tab } from 'bootstrap';

// --- INTERFACES FOR MOCK DATA ---
interface Pensioner {
  pensionID: string; name: string; type: string; category: string; post: string;
  level: string; pensionStartDate: string; scheme: string; monthlyPension: number;
  bankName: string; branch: string;
}

interface ReportData {
  calculationDetail: object; pmoTransactions: any[]; pmoMonthlyGenerate: object;
  bankDownloads: any[]; bankUploads: any[]; taxDetails: object; bankChanges: any[];
  presenceDates: any[]; oldBankPayments: any[];
}

@Component({
  selector: 'app-enquiry',
  standalone: true,
  // CRITICAL FIX: JsonPipe must be included here for the `| json` filter to work
  imports: [CommonModule, ReactiveFormsModule, JsonPipe],
  templateUrl: './enquiry.html',
  animations: [   // 👈 Add this block
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class Enquiry implements AfterViewInit {
  pensionIdControl = new FormControl('', Validators.required);
  isFinding = false;
  pensionerFound = false;
  pensionerNotFound = false;
  currentPensioner: Pensioner | null = null;
  reports: ReportData = this.getEmptyReports();

  @ViewChildren('tabButton') tabElements!: QueryList<ElementRef>;

  private readonly PENSIONERS_DB: Pensioner[] = [
    { pensionID: 'PID001', name: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer', post: 'Section Officer', level: 'Level 7', pensionStartDate: '2020-01-15', scheme: 'CPS', monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu' },
    { pensionID: 'PID002', name: 'Sita Kumari Poudel', type: 'Government', category: 'Teacher', post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2019-06-30', scheme: 'OPS', monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur' }
  ];

  private readonly REPORTS_DB: { [key: string]: ReportData } = {
    'PID001': {
      calculationDetail: { basicSalary: 42000, grade: 3000, allowance: 1500, total: 46500 },
      pmoTransactions: [ { tranID: 'TRN202407', date: new Date(), type: 'Credit', amount: 45000, description: 'Pension for July 2024' }, { tranID: 'TRN202406', date: new Date(2024, 5, 5), type: 'Credit', amount: 45000, description: 'Pension for June 2024' } ],
      pmoMonthlyGenerate: { lastRun: new Date(), status: 'Success', recordsProcessed: 5230 },
      bankDownloads: [{ file: 'NBL_JULY_2024.csv', date: new Date(), amount: 45000 }],
      bankUploads: [],
      taxDetails: { taxableIncome: 540000, taxPaid: 5400, taxRate: '1%' },
      bankChanges: [{ date: new Date(2022, 1, 1), fromBank: 'Himalayan Bank', toBank: 'Nepal Bank Limited', reason: 'Account Closed' }],
      presenceDates: [{ verificationDate: new Date(2024, 0, 15), method: 'In-person' }],
      oldBankPayments: [{ date: new Date(2021, 11, 5), amount: 40000, bank: 'Himalayan Bank' }],
    },
    'PID002': {
      calculationDetail: { basicSalary: 36000, grade: 2000, allowance: 1000, total: 39000 },
      pmoTransactions: [ { tranID: 'TRN202407-2', date: new Date(), type: 'Credit', amount: 38000, description: 'Pension for July 2024' } ],
      pmoMonthlyGenerate: { lastRun: new Date(), status: 'Success', recordsProcessed: 5230 },
      bankDownloads: [{ file: 'RBB_JULY_2024.csv', date: new Date(), amount: 38000 }],
      bankUploads: [{ file: 'RBB_RECON_JUNE.csv', date: new Date(), status: 'Success' }],
      taxDetails: { taxableIncome: 456000, taxPaid: 0, taxRate: 'Exempt' },
      bankChanges: [],
      presenceDates: [{ verificationDate: new Date(2024, 0, 2), method: 'Online Portal' }],
      oldBankPayments: [],
    }
  };

  constructor() {}

  ngAfterViewInit(): void {
    // This subscription will fire whenever the list of tab buttons changes
    // (e.g., when they are created by pensionerFound becoming true).
    this.tabElements.changes.subscribe(() => {
      this.initializeTabs();
    });
  }

  private initializeTabs(): void {
    this.tabElements.forEach(el => new Tab(el.nativeElement));
  }
  
  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;

    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetEnquiry();

    setTimeout(() => {
      const foundPensioner = this.PENSIONERS_DB.find(p => p.pensionID.toLowerCase() === id.toLowerCase());

      if (foundPensioner) {
        this.currentPensioner = foundPensioner;
        this.reports = this.REPORTS_DB[foundPensioner.pensionID] || this.getEmptyReports();
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      
      this.isFinding = false;
    }, 1200);
  }

  private resetEnquiry(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.reports = this.getEmptyReports();
  }

  private getEmptyReports(): ReportData {
    return {
      calculationDetail: {}, pmoTransactions: [], pmoMonthlyGenerate: {},
      bankDownloads: [], bankUploads: [], taxDetails: {}, bankChanges: [],
      presenceDates: [], oldBankPayments: [],
    };
  }
}