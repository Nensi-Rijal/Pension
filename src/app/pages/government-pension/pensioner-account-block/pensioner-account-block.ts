import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACE FOR PENSIONER DATA ---
interface Pensioner {
  pensionID: string; nameEng: string; type: string; category: string; post: string;
  level: string; pensionStartDate: string; scheme: string; monthlyPension: number;
  bankName: string; branch: string;
}

@Component({
  selector: 'app-pensioner-account-block',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './pensioner-account-block.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class PensionerAccountBlock implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  blockForm!: FormGroup;

  // --- UI STATE ---
  isFinding = false;
  isBlocking = false;
  pensionerFound = false;
  pensionerNotFound = false;

  // --- DATA HOLDER ---
  currentPensioner: Pensioner | null = null;

  // --- MOCK DATABASE ---
  private readonly PENSIONERS_DB: { [key: string]: Pensioner } = {
    'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer', post: 'Section Officer', level: 'Level 7', pensionStartDate: '2076/10/16', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu' },
    'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', type: 'Teacher', category: 'Head Teacher', post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2075/03/15', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur' }
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.blockForm = this.fb.group({
      remarks: ['', Validators.required],
    });
  }

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    setTimeout(() => {
      const foundPensioner = this.PENSIONERS_DB[id];
      if (foundPensioner) {
        this.currentPensioner = foundPensioner;
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      this.isFinding = false;
    }, 1000);
  }

  onBlockAccount(): void {
    if (this.blockForm.invalid) {
      alert('Remarks are required to block an account.');
      this.blockForm.markAllAsTouched();
      return;
    }
    this.isBlocking = true;
    console.log(`Blocking account for Pensioner ID: ${this.currentPensioner?.pensionID}`);
    console.log("Reason:", this.blockForm.value.remarks);

    setTimeout(() => {
      // API call to block account would go here
      alert(`Account for ${this.currentPensioner?.nameEng} has been blocked successfully.`);
      this.isBlocking = false;
      this.resetPage();
      this.pensionIdControl.reset();
    }, 1500);
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.blockForm.reset();
  }
}