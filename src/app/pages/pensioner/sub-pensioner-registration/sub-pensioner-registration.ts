import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { forkJoin } from 'rxjs';

import { SharedModule } from '../../../shared/shared-module';
import { CommonService } from '../../../_services/common.service';
import { OfficeService } from '../../../_services/offices.service';
import { PensionerSchemeService } from '../../../_services/pensioner-scheme.service';
import { UtilsService } from '../../../_services/utils.service';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';

@Component({
  selector: 'app-sub-pensioner-registration',
  imports: [SharedModule],
  templateUrl: './sub-pensioner-registration.html',
  styleUrl: './sub-pensioner-registration.css',
})
export class SubPensionerRegistration implements OnInit {
  subPensionForm!: FormGroup;
  isLoading = false;
  pensionerInfo: any;

  uploadedFiles: File[] = [];
  isDragOver = false;

  pensionerTypeList: any[] = [];
  pensionerCategoryList: any[] = [];
  subPensionerSchemeList: any[] = [];
  pensionerLevelList: any[] = [];
  pensionerPostList: any[] = [];
  provinceList: any[] = [];
  districtList: any[] = [];
  palikaList: any[] = [];
  genderList: any[] = [];
  mainBankList: any[] = [];
  bankBranchList: any[] = [];
  otherTypeList: any[] = [];
  relationList: any[] = [];

  presenceModes = [
    { value: 'Physical', id: 0 },
    { value: 'Virtual', id: 1 },
  ];

  messageMediums = [
    { value: 'SMS', id: 1 },
    { value: 'Email', id: 2 },
  ];

  statusList = [
    { value: '1-Active', id: 1 },
    { value: '2-Inactive', id: 2 },
  ];

  maritalStatusList = [
    { value: '1-Marrige', id: 1 },
    { value: '2-Single', id: 2 },
  ];

  isIncrementList = [
    { value: '1-Yes', id: 1 },
    { value: '2-Fixed', id: 2 },
  ];

  festivalMonthList = [
    { value: '01-Baisakh', id: 1 },
    { value: '02-Jestha', id: 2 },
    { value: '03-Ashadh', id: 3 },
    { value: '04-Shrawan', id: 4 },
    { value: '05-Bhadra', id: 5 },
    { value: '06-Ashwin', id: 6 },
    { value: '07-Kartik', id: 7 },
    { value: '08-Mangsir', id: 8 },
    { value: '09-Poush', id: 9 },
    { value: '10-Magh', id: 10 },
    { value: '11-Falgun', id: 11 },
    { value: '12-Chaitra', id: 12 },
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private pensionerRegistrationService: PensionerRegistrationService,
    private pensionerSchemeService: PensionerSchemeService,
    private commonService: CommonService,
    private officeService: OfficeService,
    public utilsService: UtilsService,
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.processRouteParameters();
  }

  private initializeForm(): void {
    this.subPensionForm = this.fb.group({
      pensionDeathDateNep: ['', Validators.required], // for main-pensioner
      pensionNo: ['', Validators.required],
      pensionSubPNo: ['', Validators.required],
      pensionSubPensioner: [1, Validators.required],
      pensionSubNameNep: ['', Validators.required],
      pensionSubNameEng: ['', Validators.required],
      pensionDobNep: ['', Validators.required],
      pensionAddress: ['', Validators.required],
      pensionGender: ['', Validators.required],
      pensionRelation: ['', Validators.required],
      pensionSchemeCode: ['', Validators.required],
      pensionDateNep: ['', Validators.required],
      pensionEndDateNep: [''],
      pensionPhoneNo: ['', Validators.required],
      pensionEmail: ['', [Validators.required, Validators.email]],
      panNumber: [''],
      citizenshipNo: [''],
      nationalId: ['', Validators.required],
      otherTypeCode: ['6', Validators.required],
      festivalMonth: [6, Validators.required],
      isIncrement: [1, Validators.required],
      pensionIncrementPercentage: ['', Validators.required],
      pensionReceivePercentage: ['', Validators.required],
      insuranceAmount: ['0'],
      pensionMaritalStatus: [1, Validators.required],
      pensionRemarks: [''],
      pensionStatus: [1, Validators.required],
      virtualPresenceStatus: [0, Validators.required],
      messageMedium: [null, Validators.required],

      // pensionAmount: ['', Validators.required],
      // bankName: [''],
      // bankBranch: [''],
      // district: [],
      // calculationUpto: [''],
      // newPenAmt: ['', Validators.required],
      // disableMarried: [''],
      // newPenStartDate: [''],
    });
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('pensionId');
      if (idParam) {
        this.subPensionForm.get('pensionNo')?.setValue(idParam);
        this.getMainPensionerInfo(idParam);
      } else {
        this.utilsService.openSnackBar('PensionNo is missing');
      }
    });
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerTypes(),
      this.commonService.getAllGenders(),
      this.officeService.getMainBanks(),
      this.commonService.getActivePensionerOtherTypes(),
      this.commonService.getActivePensionerRelation(),
      this.pensionerSchemeService.getActiveSummaries(),
    ]).subscribe({
      next: ([pensionerTypeData, genderData, mainBankData, otherTypeData, relationData, schemeData]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.otherTypeList = otherTypeData;
        this.relationList = relationData;
        this.subPensionerSchemeList = schemeData;
        this.isLoading = false;
      },
    });
  }

  private getMainPensionerInfo(pensionId: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.getMainPensionerByPensionId(pensionId).subscribe({
      next: (data) => {
        this.pensionerInfo = data[0];
        if (this.pensionerInfo.pension_death_date_nep) {
          this.subPensionForm.get('pensionDeathDateNep')?.setValue(this.pensionerInfo.pension_death_date_nep);
          this.subPensionForm.get('pensionDateNep')?.setValue(this.pensionerInfo.pension_death_date_nep);
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onMainBankChange() {
    const bank = this.subPensionForm.get('bankName')?.value;
    if (!bank) return;

    this.bankBranchList = [];
    this.subPensionForm.get('bankBranch')?.setValue('');
    this.getBankBranchesByMainBank(bank);
  }

  private getBankBranchesByMainBank(bank: number) {
    this.isLoading = true;
    this.officeService.getActiveOfficeSummariesByType(bank).subscribe({
      next: (data) => {
        this.bankBranchList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.subPensionForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveSubPensioner() {
    this.isLoading = true;
    this.pensionerRegistrationService.saveSubPensioner(this.subPensionForm.value).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.router.navigate(['/sub-pensioners-registration']);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/sub-pensioners-registration']);
  }

  // File upload methods (unchanged from your template)
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
  }
  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files) this.handleFiles(files);
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.click();
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.handleFiles(input.files);
  }
  private handleFiles(files: FileList): void {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];
      if (allowedTypes.includes(file.type)) {
        const exists = this.uploadedFiles.some(
          (existingFile) => existingFile.name === file.name && existingFile.size === file.size,
        );
        if (!exists) this.uploadedFiles.push(file);
      } else alert(`File type not allowed: ${file.name}`);
    }
  }

  removeFile(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024,
      sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
