import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
interface Pensioner {
  pensionID: string; nameEng: string; type: string; category: string; post: string;
  level: string; pensionStartDate: string; scheme: string; monthlyPension: number;
  bankName: string; branch: string;
}

interface AccountData {
    accountNo: string;
    lastBalance: number;
}

@Component({
  selector: 'app-bank-account-close',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './bank-account-close.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class BankAccountClose implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  closeForm!: FormGroup;

  // --- UI STATE ---
  isFinding = false;
  isClosing = false;
  pensionerFound = false;
  pensionerNotFound = false;

  // --- DATA HOLDERS ---
  currentPensioner: Pensioner | null = null;
  reasonsForClose: string[] = [ 'Active', 'Inactive', 'Rokka', 'Tameli', 'Deleted', 'Pension Amount Different', 'Account Close', 'Account Block' ];

  // --- MOCK DATABASES ---
  private readonly PENSIONERS_DB: { [key: string]: Pensioner } = {
    'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer', post: 'Section Officer', level: 'Level 7', pensionStartDate: '2076/10/16', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu' },
    'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', type: 'Teacher', category: 'Head Teacher', post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2075/03/15', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur' }
  };
   private readonly ACCOUNT_DB: { [key: string]: AccountData } = {
    'PID001': { accountNo: '1234567890', lastBalance: 1250.75 },
    'PID002': { accountNo: '0987654321', lastBalance: 500.00 },
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.closeForm = this.fb.group({
      closeDate: ['', Validators.required],
      accountNo: [{ value: '', disabled: true }],
      lastBalance: [{ value: 0, disabled: true }],
      refNo: [''],
      govtAdjustment: [0],
      otherTransfer: [0],
      reasonToClose: ['Account Close', Validators.required],
      remarks: ['']
    });
  }

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    setTimeout(() => {
      const foundPensioner = this.PENSIONERS_DB[id];
      const foundAccount = this.ACCOUNT_DB[id];

      if (foundPensioner && foundAccount) {
        this.currentPensioner = foundPensioner;
        this.closeForm.patchValue({
          accountNo: foundAccount.accountNo,
          lastBalance: foundAccount.lastBalance
        });
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      this.isFinding = false;
    }, 1000);
  }

  onCloseAccount(): void {
    if (this.closeForm.invalid) {
      alert('Please fill all required (*) fields.');
      this.closeForm.markAllAsTouched();
      return;
    }
    this.isClosing = true;
    // Get raw value to include disabled fields like accountNo
    console.log("Closing Account with Data:", this.closeForm.getRawValue());

    setTimeout(() => {
      // Here you would call a service to post the data
      alert('Account closed successfully!');
      this.isClosing = false;
      this.resetPage(); // Optional: clear page after successful close
      this.pensionIdControl.reset();
    }, 1500);
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.closeForm.reset({
        reasonToClose: 'Account Close', // Reset form with a default reason
        govtAdjustment: 0,
        otherTransfer: 0
    });
  }
}