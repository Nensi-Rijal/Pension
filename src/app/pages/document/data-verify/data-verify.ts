// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { animate, style, transition, trigger } from '@angular/animations';

// // --- INTERFACES ---
// interface PensionerData {
//   pensionID: string;
//   sanketNo: string;
//   nameNep: string;
//   nameEng: string;
//   type: string;
//   category: string;
//   post: string;
//   level: string;
//   accountNo: string;
//   retiredOffice: string;
//   retiredDate: string;
//   dateOfDeath: string;
//   disable: boolean;
//   presenceDate: string;
//   pStartDate: string;
//   endDate: string;
//   subName: string;
//   subNameEng: string;
//   relation: string;
//   gender: string;
//   address: string;
//   dateOfBirth: string;
//   pensionScheme: string;
//   startPenAmt: number;
//   bankName: string;
//   district: string;
//   phoneNo: string;
//   calculationUpto: string;
//   newPensAmt: number;
//   status: string;
//   receivePerc: number;
//   remarks: string;
//   insuAmt: number;
//   married: boolean;
//   pensionerType: 'Main' | 'Sub';
//   verifiedStatus: string;
//   payStartDate: string;
// }

// interface DropdownOptions {
//     types: string[];
//     relations: string[];
//     genders: string[];
//     schemes: string[];
//     banks: string[];
//     districts: string[];
//     statuses: string[];
//     verifiedStatuses: string[];
// }

// @Component({
//   selector: 'app-data-verify',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './data-verify.html',
//   animations: [
//     trigger('fadeInOut', [
//       transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
//     ]),
//   ],
// })
// export class DataVerify implements OnInit {
//   pensionIdControl = new FormControl('', Validators.required);
//   verifyForm!: FormGroup;

//   // --- UI STATE ---
//   isFinding = false;
//   isSaving = false;
//   pensionerFound = false;
//   pensionerNotFound = false;

//   // --- STATIC DATA FOR DROPDOWNS ---
//   options: DropdownOptions = {
//     types: ['निजामति', 'प्रहरी र अनुसन्धान', 'शिक्षक', 'नेपाली सेना', 'प्रकार नखुलेको', 'अन्य', 'निजामति, प्रहरी र अनुसन्धान'],
//     relations: ['पती', 'पत्नी', 'छोरा', 'बाबु', 'आमा', 'छोरी', 'दाजु', 'भाई', 'दिदि', 'बैनि', 'नाती', 'पत्नी २', '----', 'बुहारी', 'पत्नी ३', 'भतिजा', 'भान्जा'],
//     genders: ['Please select', 'MALE', 'FEMALE', 'OTHER'],
//     schemes: ['कर्मचारी आफैले पाउने निवृत्तभरण', 'आजिवन पारिवारिक निवृत्तभरण', 'सन्तती बृत्ति र शैक्षिक बृत्ति', /*... shortened for brevity ...*/ 'निवृत्तभरण + ५०%  अशक्त भत्ता'],
//     banks: ['निवृत्तभरण व्यवस्थापन कार्यालय', 'नेपाल बैंक लि.', 'राष्ट्रिय बाणिज्य बैंक लि.'],
//     districts: ['भोजपुर', 'काठमाडौं', 'ताप्लेजुङ', 'धनकुटा', 'इलाम', 'झापा', /*... shortened for brevity ...*/ 'कैलाली', 'कञ्चनपुर'],
//     statuses: ['सक्रिय', 'निस्क्रिय', 'रोक्का', 'तामेलि', 'रद्द', 'नि.भ. रकम फरक', 'खाता बन्द', 'खाता रोक्का'],
//     verifiedStatuses: ['NOT VERIFIED', 'VERIFIED', 'AMOUNT ONLY UPDATE', 'INCOMPLETE DOCUMENT', 'OTHER'],
//   };

//   // --- MOCK DATABASE ---
//   private readonly PENSIONERS_DB: { [key: string]: PensionerData } = {
//     'PID001': {
//         pensionID: 'PID001', sanketNo: 'SN-123', nameNep: 'राम बहादुर श्रेष्ठ', nameEng: 'Ram Bahadur Shrestha',
//         type: 'निजामति', category: 'Officer', post: 'Section Officer', level: '7', accountNo: '1234567890',
//         retiredOffice: 'Ministry of Finance', retiredDate: '2076/10/15', dateOfDeath: '', disable: false,
//         presenceDate: '2081/01/01', pStartDate: '2076/10/16', endDate: '', subName: 'Ram Bahadur Shrestha',
//         subNameEng: 'Ram Bahadur Shrestha', relation: '----', gender: 'MALE', address: 'Kathmandu', dateOfBirth: '2016/05/20',
//         pensionScheme: 'कर्मचारी आफैले पाउने निवृत्तभरण', startPenAmt: 45000, bankName: 'नेपाल बैंक लि.',
//         district: 'काठमाडौं', phoneNo: '9851012345', calculationUpto: '2082.04.31', newPensAmt: 46500,
//         status: 'सक्रिय', receivePerc: 100, remarks: 'All clear', insuAmt: 0, married: true,
//         pensionerType: 'Main', verifiedStatus: 'VERIFIED', payStartDate: '2076/11/01'
//     }
//   };

//   constructor(private fb: FormBuilder) {}

//   ngOnInit(): void {
//     this.initializeForm();
//   }

//   initializeForm(): void {
//     this.verifyForm = this.fb.group({
//         pid: [{ value: '', disabled: true }], // Keep original Pension ID read-only
//         sanketNo: [''], nameNep: ['', Validators.required], nameEng: ['', Validators.required],
//         type: ['', Validators.required], category: ['', Validators.required], post: ['', Validators.required],
//         level: ['', Validators.required], accountNo: [''], retiredOffice: [''], retiredDate: ['', Validators.required],
//         dateOfDeath: [''], disable: [false], presenceDate: [''], pStartDate: ['', Validators.required],
//         endDate: [''], subName: ['', Validators.required], subNameEng: ['', Validators.required],
//         relation: [''], gender: [''], address: [''], dateOfBirth: [''], pensionScheme: [''],
//         startPenAmt: [0, [Validators.required, Validators.min(1)]], bankName: ['', Validators.required],
//         district: ['', Validators.required], phoneNo: [''], calculationUpto: ['', Validators.required],
//         newPensAmt: [0, [Validators.required, Validators.min(1)]], status: ['', Validators.required],
//         receivePerc: [100, Validators.required], remarks: [''], insuAmt: [0], married: [false],
//         pensionerType: ['Main', Validators.required], verifiedStatus: ['NOT VERIFIED'],
//         payStartDate: ['', Validators.required]
//     });
//   }

//   onFindPensioner(): void {
//     if (this.pensionIdControl.invalid) return;
//     const id = this.pensionIdControl.value!.trim();
//     this.isFinding = true;
//     this.resetPage();

//     setTimeout(() => {
//       const foundData = this.PENSIONERS_DB[id];
//       if (foundData) {
//         this.verifyForm.patchValue(foundData);
//         this.verifyForm.controls['pid'].setValue(foundData.pensionID); // Set the read-only PID
//         this.pensionerFound = true;
//       } else {
//         this.pensionerNotFound = true;
//       }
//       this.isFinding = false;
//     }, 1200);
//   }
  
//   onSave(): void {
//     if (this.verifyForm.invalid) {
//       alert('Please fill all required (*) fields.');
//       this.verifyForm.markAllAsTouched(); // Show validation errors
//       return;
//     }
//     this.isSaving = true;
//     console.log("Saving Data:", this.verifyForm.value);
//     setTimeout(() => {
//         this.isSaving = false;
//         alert('Data saved successfully!');
//     }, 1500);
//   }

//   onSaveAndNew(): void {
//     this.onSave(); // First, save the current form
//     if (this.verifyForm.valid) {
//       // If save was successful, reset for a new entry
//       setTimeout(() => this.resetPage(true), 1600);
//     }
//   }
  
//   resetPage(clearSearch: boolean = false): void {
//       this.pensionerFound = false;
//       this.pensionerNotFound = false;
//       this.verifyForm.reset({
//         // Reset with default values
//         disable: false, married: false, receivePerc: 100, insuAmt: 0,
//         pensionerType: 'Main', verifiedStatus: 'NOT VERIFIED'
//       });
//       if (clearSearch) {
//           this.pensionIdControl.reset();
//       }
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PensionerInfoService } from '../../../services/pensioner-info.service';
import { NgClass } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';


@Component({
  selector: 'app-data-verify',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './data-verify.html',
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
export class DataVerify implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  verifyForm!: FormGroup;

  isFinding = false;
  isSaving = false;
  pensionerFound = false;
  pensionerNotFound = false;

  // --- Static Data for Dropdowns (move to backend in future) ---
  options = {
    types: ['निजामति', 'प्रहरी र अनुसन्धान', 'शिक्षक', 'नेपाली सेना', 'प्रकार नखुलेको', 'अन्य', 'निजामति, प्रहरी र अनुसन्धान'],
    relations: ['पती', 'पत्नी', 'छोरा', 'बाबु', 'आमा', 'छोरी', 'दाजु', 'भाई', 'दिदि', 'बैनि', 'नाती', 'पत्नी २', '----', 'बुहारी', 'पत्नी ३', 'भतिजा', 'भान्जा'],
    genders: ['Please select', 'MALE', 'FEMALE', 'OTHER'],
    schemes: ['कर्मचारी आफैले पाउने निवृत्तभरण', 'आजिवन पारिवारिक निवृत्तभरण', 'सन्तती बृत्ति र शैक्षिक बृत्ति', 'निवृत्तभरण + ५०%  अशक्त भत्ता'],
    banks: ['निवृत्तभरण व्यवस्थापन कार्यालय', 'नेपाल बैंक लि.', 'राष्ट्रिय बाणिज्य बैंक लि.'],
    districts: ['भोजपुर', 'काठमाडौं', 'ताप्लेजुङ', 'धनकुटा', 'इलाम', 'झापा', 'कैलाली', 'कञ्चनपुर'],
    statuses: ['सक्रिय', 'निस्क्रिय', 'रोक्का', 'तामेलि', 'रद्द', 'नि.भ. रकम फरक', 'खाता बन्द', 'खाता रोक्का'],
    verifiedStatuses: ['NOT VERIFIED', 'VERIFIED', 'AMOUNT ONLY UPDATE', 'INCOMPLETE DOCUMENT', 'OTHER'],
  };

  constructor(private fb: FormBuilder, private infoService: PensionerInfoService) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.verifyForm = this.fb.group({
      pid: [{ value: '', disabled: true }],
      sanketNo: [''], nameNep: ['', Validators.required], nameEng: ['', Validators.required],
      type: ['', Validators.required], category: ['', Validators.required], post: ['', Validators.required],
      level: ['', Validators.required], accountNo: [''], retiredOffice: [''], retiredDate: ['', Validators.required],
      dateOfDeath: [''], disable: [false], presenceDate: [''], pStartDate: ['', Validators.required],
      endDate: [''], subName: ['', Validators.required], subNameEng: ['', Validators.required],
      relation: [''], gender: [''], address: [''], dateOfBirth: [''], pensionScheme: [''],
      startPenAmt: [0, [Validators.required, Validators.min(1)]], bankName: ['', Validators.required],
      district: ['', Validators.required], phoneNo: [''], calculationUpto: ['', Validators.required],
      newPensAmt: [0, [Validators.required, Validators.min(1)]], status: ['', Validators.required],
      receivePerc: [100, Validators.required], remarks: [''], insuAmt: [0], married: [false],
      pensionerType: ['Main', Validators.required], verifiedStatus: ['NOT VERIFIED'],
      payStartDate: ['', Validators.required]
    });
  }

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    this.infoService.getPensionerInfo(id).subscribe({
      next: (res) => {
        if (res && res.data) {
          this.verifyForm.patchValue(res.data);
          this.verifyForm.controls['pid'].setValue(res.data.pensionId);
          this.pensionerFound = true;
        } else {
          this.pensionerNotFound = true;
        }
        this.isFinding = false;
      },
      error: () => {
        this.pensionerNotFound = true;
        this.isFinding = false;
      }
    });
  }

  onSave(): void {
    if (this.verifyForm.invalid) {
      alert('Please fill all required (*) fields.');
      this.verifyForm.markAllAsTouched();
      return;
    }
    this.isSaving = true;
    // Only send fields that are enabled or relevant
    const data = this.verifyForm.getRawValue();
    const pid = data.pid;
    this.infoService.updatePensionerInfo(pid, data).subscribe({
      next: () => {
        this.isSaving = false;
        alert('Data saved successfully!');
      },
      error: () => {
        this.isSaving = false;
        alert('Failed to save data');
      }
    });
  }

  onSaveAndNew(): void {
    this.onSave();
    if (this.verifyForm.valid) {
      setTimeout(() => this.resetPage(true), 1600);
    }
  }

  resetPage(clearSearch: boolean = false): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.verifyForm.reset({
      disable: false, married: false, receivePerc: 100, insuAmt: 0,
      pensionerType: 'Main', verifiedStatus: 'NOT VERIFIED'
    });
    if (clearSearch) {
      this.pensionIdControl.reset();
    }
  }
}