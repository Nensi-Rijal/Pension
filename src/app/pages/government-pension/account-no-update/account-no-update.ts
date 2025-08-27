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

interface AccountDetails {
    accountNo: string;
    accountEngName: string;
}

@Component({
  selector: 'app-account-no-update',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './account-no-update.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class AccountNoUpdate implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  updateForm!: FormGroup;

  // --- UI STATE ---
  isFinding = false;
  isUpdating = false;
  pensionerFound = false;
  pensionerNotFound = false;

  // --- DATA HOLDERS ---
  currentPensioner: Pensioner | null = null;

  // --- MOCK DATABASES ---
  private readonly PENSIONERS_DB: { [key: string]: Pensioner } = {
    'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer', post: 'Section Officer', level: 'Level 7', pensionStartDate: '2076/10/16', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu' },
    'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', type: 'Teacher', category: 'Head Teacher', post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2075/03/15', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur' }
  };
  private readonly ACCOUNT_DB: { [key: string]: AccountDetails } = {
    'PID001': { accountNo: '1234567890123', accountEngName: 'RAM BAHADUR SHRESTHA' },
    'PID002': { accountNo: '9876543210987', accountEngName: 'SITA KUMARI POUDEL' },
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.updateForm = this.fb.group({
      openDate: ['', Validators.required],
      accountNo: ['', Validators.required],
      accountEngName: ['', Validators.required],
      refNo: [''],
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

      if (foundPensioner) {
        this.currentPensioner = foundPensioner;
        // Pre-fill form with existing account details
        if (foundAccount) {
          this.updateForm.patchValue({
              accountNo: foundAccount.accountNo,
              accountEngName: foundAccount.accountEngName
          });
        }
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      this.isFinding = false;
    }, 1000);
  }

  onUpdate(): void {
    if (this.updateForm.invalid) {
      alert('Please fill all required (*) fields.');
      this.updateForm.markAllAsTouched();
      return;
    }
    this.isUpdating = true;
    console.log("Updating Account with:", this.updateForm.value);

    setTimeout(() => {
      // Here you would send the data to a service
      alert('Bank Account details updated successfully!');
      this.isUpdating = false;
    }, 1500);
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.updateForm.reset();
  }
}