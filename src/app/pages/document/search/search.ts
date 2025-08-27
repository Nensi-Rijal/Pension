// import { CommonModule, CurrencyPipe } from '@angular/common';
// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// // --- THE COMPLETE INTERFACE WITH ALL FIELDS ---
// interface PensionerRecord {
//   id: number;
//   dateNep?: string;
//   dateEng?: string;
//   pTypeCode?: string;
//   pCategoryCode?: string;
//   pNo?: string;
//   pNameNep?: string;
//   pNameEng?: string;
//   pAddress?: string;
//   pPostCode?: string;
//   pDobNep?: string;
//   pDobEng?: string;
//   pRetairNep?: string;
//   pRetairEng?: string;
//   pAmountPerMonths?: number;
//   pDateNep?: string;
//   pDateEng?: string;
//   pEndDateType?: string;
//   pEndDateNep?: string;
//   pEndDateEng?: string;
//   pBankCode?: string;
//   pPaidUpto?: string;
//   pLastSetAmount?: number;
//   pStatus?: 'Active' | 'Inactive' | 'Deceased';
//   pRemarks?: string;
//   userCode?: string;
//   entryDate?: string;
//   pRetairOffice?: string;
//   pensionType?: string; // User-friendly name
//   pLevelCode?: string;
//   pLastSetDate?: string;
//   pSex?: 'Male' | 'Female' | 'Other';
//   pSubName?: string;
//   pRelationCode?: string;
//   pSubPattaNo?: string;
//   pEmployeeNo?: string;
//   pDataEdit?: boolean;
//   pDeathDateNep?: string;
//   pReceivePercentage?: number;
//   pSubPensioner?: boolean;
//   mainBankCode?: string;
//   pPhoneNo?: string;
//   pSubNameEng?: string;
//   pAccountNo?: string;
//   bankCode?: string;
//   district?: string;
//   vdc?: string;
//   ward?: string;
//   festivalMonth?: string;
//   increment?: number;
//   presentDate?: string;
//   isYear60?: boolean;
//   year60Date?: string;
//   isYear75?: boolean;
//   year75Date?: string;
//   isYear85?: boolean;
//   year85Date?: string;
//   disable?: boolean;
//   married?: boolean;
//   insurance?: boolean;
//   seqNo?: number;
//   castNepMain?: string;
//   castNepSub?: string;
//   oldAcNumber?: string;
//   newtonAC?: string;
//   oldAmt?: number;
//   panno?: string;
//   citizenship?: string;
//   nationalId?: string;
//   balance?: number;
//   lastCalDate?: string;
//   lastPostDate?: string;
//   recalculate?: boolean;
//   validDate?: string;
//   bankName?: string; // User-friendly name
// }

// @Component({
//   selector: 'app-search',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
//   templateUrl: './search.html',
// })
// export class Search {
//   searchForm: FormGroup;
//   isSearching = false;
//   searchPerformed = false;
//   searchResults: PensionerRecord[] = [];

//   // --- THE COMPLETE LIST OF SEARCHABLE FIELDS ---
//   searchableFields = [
//     { value: 'id', label: 'ID' },
//     { value: 'dateNep', label: 'Date (Nepali)' },
//     { value: 'dateEng', label: 'Date (English)' },
//     { value: 'pTypeCode', label: 'Pensioner Type Code' },
//     { value: 'pCategoryCode', label: 'Category Code' },
//     { value: 'pNo', label: 'Pensioner No' },
//     { value: 'pNameNep', label: 'Name (Nepali)' },
//     { value: 'pNameEng', label: 'Name (English)' },
//     { value: 'pAddress', label: 'Address' },
//     { value: 'pPostCode', label: 'Post Code' },
//     { value: 'pDobNep', label: 'DOB (Nepali)' },
//     { value: 'pDobEng', label: 'DOB (English)' },
//     { value: 'pRetairNep', label: 'Retirement Date (Nepali)' },
//     { value: 'pRetairEng', label: 'Retirement Date (English)' },
//     { value: 'pAmountPerMonths', label: 'Monthly Amount' },
//     { value: 'pEndDateType', label: 'End Date Type' },
//     { value: 'pBankCode', label: 'Bank Code' },
//     { value: 'pPaidUpto', label: 'Paid Upto' },
//     { value: 'pStatus', label: 'Status' },
//     { value: 'pRemarks', label: 'Remarks' },
//     { value: 'userCode', label: 'User Code' },
//     { value: 'entryDate', label: 'Entry Date' },
//     { value: 'pRetairOffice', label: 'Retirement Office' },
//     { value: 'pensionType', label: 'Pension Type' },
//     { value: 'pLevelCode', label: 'Level Code' },
//     { value: 'pSex', label: 'Sex' },
//     { value: 'pEmployeeNo', label: 'Employee No' },
//     { value: 'pPhoneNo', label: 'Phone No' },
//     { value: 'pAccountNo', label: 'Account No' },
//     { value: 'district', label: 'District' },
//     { value: 'panno', label: 'PAN No' },
//     { value: 'citizenship', label: 'Citizenship' },
//     { value: 'nationalId', label: 'National ID' }
//     // Add other fields as needed for the dropdown
//   ];

//   private readonly PENSIONERS_DB: PensionerRecord[] = [
//     { id: 1, pNo: 'PN-1001', pNameEng: 'Gopal Sharma', pNameNep: 'गोपाल शर्मा', pensionType: 'Government', pCategoryCode: 'Officer', pStatus: 'Active', pAmountPerMonths: 52000, bankName: 'Nabil Bank', pAccountNo: '1234567890123', pPhoneNo: '9851012345', citizenship: '12-34-5678', panno: 'PAN12345' },
//     { id: 2, pNo: 'PN-1002', pNameEng: 'Hari Maya Rai', pNameNep: 'हरि माया राई', pensionType: 'Teacher', pCategoryCode: 'Assistant', pStatus: 'Active', pAmountPerMonths: 35500, bankName: 'Global IME Bank', pAccountNo: '9876543210987', pPhoneNo: '9841054321', citizenship: '98-76-5432', panno: 'PAN67890' },
//     { id: 3, pNo: 'PN-1003', pNameEng: 'Sita Devi Karki', pNameNep: 'सीता देवी कार्की', pensionType: 'Government', pCategoryCode: 'Officer', pStatus: 'Inactive', pAmountPerMonths: 48000, bankName: 'Nabil Bank', pAccountNo: '5555666677777', pPhoneNo: '9803011223', citizenship: '33-44-5566', panno: 'PAN55555' },
//   ];

//   constructor(private fb: FormBuilder) {
//     this.searchForm = this.fb.group({
//       searchField: ['', Validators.required],
//       searchText: ['', Validators.required],
//     });
//   }

//   onSearch(): void {
//     if (this.searchForm.invalid) {
//       this.searchForm.markAllAsTouched();
//       return;
//     }

//     this.isSearching = true;
//     this.searchPerformed = true;
//     this.searchResults = [];

//     setTimeout(() => {
//       const { searchField, searchText } = this.searchForm.value;
//       const lowerCaseSearchText = searchText.toLowerCase();

//       this.searchResults = this.PENSIONERS_DB.filter((pensioner) => {
//         const pensionerValue = (pensioner as any)[searchField];
//         if (pensionerValue != null) { // Use != null to catch both null and undefined
//           return pensionerValue.toString().toLowerCase().includes(lowerCaseSearchText);
//         }
//         return false;
//       });

//       this.isSearching = false;
//     }, 1000);
//   }
// }

import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerInfoService } from '../../../services/pensioner-info.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './search.html',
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
export class Search {
  searchForm: FormGroup;
  isSearching = false;
  searchPerformed = false;
  searchResults: any[] = [];

  // --- THE COMPLETE LIST OF SEARCHABLE FIELDS ---
  searchableFields = [
    { value: 'id', label: 'ID' },
    { value: 'pNo', label: 'Pensioner No' },
    { value: 'pNameEng', label: 'Name (English)' },
    { value: 'pNameNep', label: 'Name (Nepali)' },
    { value: 'bankName', label: 'Bank' },
    { value: 'pAccountNo', label: 'Account No' },
    { value: 'pStatus', label: 'Status' }
    // Add more as needed
  ];

  constructor(private fb: FormBuilder, private infoService: PensionerInfoService) {
    this.searchForm = this.fb.group({
      searchField: ['', Validators.required],
      searchText: ['', Validators.required],
    });
  }

  // onSearch(): void {
  //   if (this.searchForm.invalid) {
  //     this.searchForm.markAllAsTouched();
  //     return;
  //   }
  //   this.isSearching = true;
  //   this.searchPerformed = true;
  //   this.searchResults = [];

  //   // Example: replace with backend API if exists
  //   // For now, use PensionerInfoService, e.g. /api/pensioners/search?field=...&text=...
  //   // Here we just simulate a result
  //   setTimeout(() => {
  //     // Call backend API and assign to this.searchResults
  //     // this.infoService.searchPensioners(this.searchForm.value).subscribe(...)
  //     this.isSearching = false;
  //   }, 1000);
  // }
  onSearch(): void {
  if (this.searchForm.invalid) {
    this.searchForm.markAllAsTouched();
    return;
  }
  this.isSearching = true;
  this.searchPerformed = true;
  this.searchResults = [];

  const { searchField, searchText } = this.searchForm.value;
  // Call backend search API
  this.infoService.searchPensioners(searchField, searchText).subscribe({
    // next: (res) => {
    //   this.searchResults = res.data || [];
    //   this.isSearching = false;
    // },
    // error: () => {
    //   this.searchResults = [];
    //   this.isSearching = false;
    // },
  });
}
}