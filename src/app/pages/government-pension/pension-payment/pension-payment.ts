import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

interface Pensioner {
  pensionID: string; nameEng: string; type: string; category: string; post: string;
  level: string; pensionStartDate: string; scheme: string; monthlyPension: number;
  bankName: string; branch: string; accountNo: string; presentDate: string;
}

// Interface for data found by Reference Number
interface ReferenceData {
    pensionID: string;
    paymentFrom: string;
    paymentTo: string;
    totalPayment: number;
    additionalPayment: number;
    tax: number;
    remarks: string;
}

@Component({
  selector: 'app-pension-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './pension-payment.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class PensionPayment implements OnInit {
  paymentTypeControl = new FormControl('none', Validators.required);
  paymentForm!: FormGroup; // A single form to handle all fields

  isFinding = false;
  isPosting = false;
  pensionerFound = false;

  currentPensioner: Pensioner | null = null;

  // --- MOCK DATABASES ---
  private readonly PENSIONERS_DB: { [key: string]: Pensioner } = {
    'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer', post: 'Section Officer', level: 'Level 7', pensionStartDate: '2076/10/16', scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', monthlyPension: 45000, bankName: 'Nepal Bank Limited', branch: 'Kathmandu', accountNo: '1234567890', presentDate: '2024-07-01' },
    'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', type: 'Teacher', category: 'Head Teacher', post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2075/03/15', scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', monthlyPension: 38000, bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur', accountNo: '0987654321', presentDate: '2024-06-20' }
  };
  
  private readonly REFERENCE_DB: { [key: string]: ReferenceData } = {
      'REF-ABC-001': { pensionID: 'PID001', paymentFrom: '2081.01.01', paymentTo: '2081.03.31', totalPayment: 135000, additionalPayment: 2000, tax: 1370, remarks: 'Arrears payment as per letter no. 123' },
      'REF-XYZ-002': { pensionID: 'PID002', paymentFrom: '2081.02.01', paymentTo: '2081.02.29', totalPayment: 38000, additionalPayment: 0, tax: 380, remarks: 'Missed payment for Falgun' }
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const today = new Date().toLocaleDateString('en-CA').replace(/-/g, '.');

    this.paymentForm = this.fb.group({
      pensionID: [''],
      refNo: [''],
      transactionDate: [today],
      accountNo: [''],
      paymentFrom: ['', Validators.required],
      paymentTo: ['', Validators.required],
      monthlyPension: [0],
      totalPayment: [0],
      additionalPayment: [0],
      transferFromAccount: [0],
      tax: [0],
      remarks: ['']
    });

    this.paymentTypeControl.valueChanges.subscribe((type) => {
        this.resetPage();
        if (type === 'direct') {
            this.paymentForm.get('pensionID')?.setValidators([Validators.required]);
            this.paymentForm.get('refNo')?.clearValidators();
        } else if (type === 'ref') {
            this.paymentForm.get('refNo')?.setValidators([Validators.required]);
            this.paymentForm.get('pensionID')?.clearValidators();
        }
        this.paymentForm.get('pensionID')?.updateValueAndValidity();
        this.paymentForm.get('refNo')?.updateValueAndValidity();
    });
  }

  onFindPensioner(): void {
    const paymentType = this.paymentTypeControl.value;
    this.isFinding = true;
    this.pensionerFound = false;

    setTimeout(() => {
        let foundPensioner: Pensioner | undefined;
        let idToFind: string | undefined;

        if (paymentType === 'direct') {
            idToFind = this.paymentForm.get('pensionID')?.value?.trim();
            foundPensioner = this.PENSIONERS_DB[idToFind!];
        } else if (paymentType === 'ref') {
            const refNo = this.paymentForm.get('refNo')?.value?.trim();
            const refData = this.REFERENCE_DB[refNo];
            if (refData) {
                idToFind = refData.pensionID;
                foundPensioner = this.PENSIONERS_DB[idToFind];
                // Pre-fill the form with data from the reference number
                this.paymentForm.patchValue(refData);
            }
        }

      if (foundPensioner) {
        this.currentPensioner = foundPensioner;
        this.pensionerFound = true;
        // Always populate these fields from the master pensioner record
        this.paymentForm.patchValue({
            pensionID: foundPensioner.pensionID,
            accountNo: foundPensioner.accountNo,
            monthlyPension: foundPensioner.monthlyPension
        });
      } else {
        alert('Pensioner or Reference No not found!');
        this.resetPage();
      }
      this.isFinding = false;
    }, 1000);
  }
  
  onCalculatePension() { alert('Pension Calculator would open here.'); }
  onCalculateTax() { alert('Tax Calculator would open here.'); }

  onPost(): void {
    if (!this.pensionerFound) {
      alert('Please find a pensioner first.');
      return;
    }
    if (this.paymentForm.invalid) {
        alert('Please ensure all required fields are filled.');
        this.paymentForm.markAllAsTouched();
        return;
    }
    this.isPosting = true;
    setTimeout(() => {
      console.log("Posting Payment Data:", this.paymentForm.value);
      alert('Payment posted successfully!');
      this.isPosting = false;
    }, 1500);
  }
  
  onPrintSlip(): void {
      if (!this.pensionerFound) { return; }
      alert('Generating Payment Slip PDF...');
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.currentPensioner = null;
    this.paymentForm.reset({
      transactionDate: new Date().toLocaleDateString('en-CA').replace(/-/g, '.')
    });
  }
}