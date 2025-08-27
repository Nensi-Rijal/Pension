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

interface CalculationResult {
    calcFrom: string;
    calcTo: string;
    newPensionStartDate: string;
    newPensionEndDate: string;
    newPensionAmount: number;
}

@Component({
  selector: 'app-pension-calculator',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './pension-calculator.html',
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
export class PensionCalculator implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  calculatorForm!: FormGroup;

  // --- UI STATE ---
  isFinding = false;
  isCalculating = false;
  pensionerFound = false;
  pensionerNotFound = false;
  calculationDone = false;

  // --- DATA HOLDERS ---
  currentPensioner: Pensioner | null = null;
  calculationResult: CalculationResult | null = null;
  schemes: string[] = [ 'कर्मचारी आफैले पाउने निवृत्तभरण', 'आजिवन पारिवारिक निवृत्तभरण', 'सन्तती बृत्ति र शैक्षिक बृत्ति','असाधारण पारिवारिक निवृत्तभरण','अशक्त बृत्ति मात्र','द्वन्दमा परि अशक्तको निवृत्तभरण + अशक्त भत्ता','अमर प्रहरीको सन्ततीले पाउने सन्तती बृत्ति र शैक्षिक बृत्ति','अनाथ सन्ततीले पाउने निवृत्तभरण','सात बर्षे पारिवारिक निवृत्तभरण','सात बर्षे पुरा तलब','निवृत्तभरणको प्रकार नखुलेको','अदालतको आदेश अनुसार','अमर प्रहरी परिवारले पाउने निवृत्तभरण','आजिवन पारिवारिक + असाधारण पारिवारिक निवृत्तभरण','अनाथ सन्ततीले पाउने नि‍वृत्तभरण + शैक्षिक र सन्तती बृत्ति','सन्तती बृत्ति मात्र','कर्मचारी आफैले पाउने निवृत्तभरण + ६० वर्षे थप','आजिवन पारिवारिक निवृत्तभरण + ६० वर्षे थप','कर्मचारी आफैले पाउने निवृत्तभरण + ७५ वर्षे थप','आजिवन पारिवारिक निवृत्तभरण + ७५ वर्षे थप','कर्मचारी आफैले पाउने निवृत्तभरण + ८५ वर्षे थप','आजिवन पारिवारिक निवृत्तभरण + ८५ वर्षे थप','सात बर्षे पारिवारिक + असाधारण पारिवारिक निवृत्तभरण','मासिक भत्ता (नेपाल सरकारको निर्णय अनुसार)','कर्मचारी आफैले पाउने निवृतभरण + अशक्त वृर्ति','कर्मचारी आफैले पाउने निवृत्तभरण + अशक्त बृत्ति + कुरुवा खर्च','सात बर्षे तलब + अशक्त बृत्ति','सात बर्षे तलब + अशक्त बृत्ति + कुरुवा खर्च','तामेली भएको','द्वन्दमा परि अशक्तको अशक्त भत्ता','द्वन्दमा परि अशक्तको अशक्त भत्ता + कुरुवा खर्च','द्वन्दमा परि अशक्तको निवृत्तभरण + अशक्त भत्ता + कुरुवा खर्च','द्वन्दमा परि अशक्तको सन्ततीले पाउने शैक्षिक र सन्तती बृत्ति','असाधारण पारिवारिक बृत्ति (बाबु वा आमा) असाधारणको 2/3','सात बर्षे स्वेच्छिक स्वास्थ्य','बढी भुक्तानी हिसाब मिलान','सात वर्षे तलब‌‍+ २५% अशक्त भत्ता','सात वर्षे तलब‌‍+ ३३% अशक्त भत्ता','सात वर्षे तलब‌‍ + ५०% अशक्त भत्ता','निवृत्तभरण + २५% अशक्त भत्ता','निवृत्तभरण + ३३% अशक्त भत्ता', 'निवृत्तभरण + ५०%  अशक्त भत्ता' ];

  // --- MOCK DATABASE ---'
  private readonly PENSIONERS_DB: { [key: string]: Pensioner } = {
    'PID001': {
      pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', type: 'Government', category: 'Officer',
      post: 'Section Officer', level: 'Level 7', pensionStartDate: '2076/10/16',
      scheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', monthlyPension: 45000,
      bankName: 'Nepal Bank Limited', branch: 'Kathmandu'
    },
     'PID002': {
      pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', type: 'Teacher', category: 'Head Teacher',
      post: 'Head Teacher', level: 'Level 6', pensionStartDate: '2075/03/15',
      scheme: 'सात बर्षे पारिवारिक निवृत्तभरण', monthlyPension: 38000,
      bankName: 'Rastriya Banijya Bank', branch: 'Lalitpur'
    }
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.calculatorForm = this.fb.group({
      startDate: ['', Validators.required],
      startAmount: [null, Validators.required],
      scheme: ['', Validators.required],
      endDate: ['', Validators.required],
    });
  }

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    setTimeout(() => {
      const foundData = this.PENSIONERS_DB[id];
      if (foundData) {
        this.currentPensioner = foundData;
        // Pre-fill the form with found data
        this.calculatorForm.patchValue({
            startDate: foundData.pensionStartDate,
            startAmount: foundData.monthlyPension,
            scheme: foundData.scheme,
        });
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      this.isFinding = false;
    }, 1000);
  }

  onCalculate(): void {
    if (this.calculatorForm.invalid) {
      alert('Please fill all calculator fields, including End Date.');
      this.calculatorForm.markAllAsTouched();
      return;
    }
    this.isCalculating = true;
    this.calculationDone = false;
    
    console.log('Calculating with:', this.calculatorForm.value);

    setTimeout(() => {
        // Simulate a calculation result
        this.calculationResult = {
            calcFrom: this.calculatorForm.value.startDate,
            calcTo: this.calculatorForm.value.endDate,
            newPensionStartDate: '2082/05/01',
            newPensionEndDate: '2083/04/31',
            newPensionAmount: this.calculatorForm.value.startAmount * 1.1 // e.g., 10% increase
        };
        
        this.isCalculating = false;
        this.calculationDone = true;
    }, 1500);
  }
  
  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.calculationDone = false;
    this.currentPensioner = null;
    this.calculationResult = null;
    this.calculatorForm.reset();
  }
}