import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../../_services/common.service';
import { OfficeService } from '../../../../../_services/offices.service';
import { PensionerLevelService } from '../../../../../_services/pensioner-level.service';
import { PensionerPostService } from '../../../../../_services/pensioner-post.service';
import { PensionerSchemeService } from '../../../../../_services/pensioner-scheme.service';
import { UtilsService } from '../../../../../_services/utils.service';
import { SharedModule } from '../../../../../shared/shared-module';
import { PensionerRegistrationService } from '../../../../../_services/pensioner-registration.service';

@Component({
  selector: 'app-sub-pensioner-registration-direct',
  imports: [SharedModule],
  templateUrl: './sub-pensioner-registration-direct.html',
  styleUrl: './sub-pensioner-registration-direct.css',
})
export class SubPensionerRegistrationDirect implements OnInit {
  subPensionFormDirect!: FormGroup;
  isLoading = false;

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
  isOnline = false;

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
    private pensionerLevelService: PensionerLevelService,
    private commonService: CommonService,
    private officeService: OfficeService,
    private utilsService: UtilsService,
    private pensionerPostService: PensionerPostService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
  }

  private initializeForm(): void {
    this.subPensionFormDirect = this.fb.group({
      pensionNo: ['', Validators.required],
      pensionTypeCode: ['', Validators.required],
      pensionCategoryCode: ['', Validators.required],
      pensionPostCode: ['', Validators.required],
      pensionLevelCode: ['', Validators.required],

      pensionNameNep: ['', Validators.required],
      pensionNameEng: ['', Validators.required],
      pensionGender: ['', Validators.required],
      pensionRelation: [0],
      pensionDobNep: ['', Validators.required],
      pensionProvince: [''],
      pensionDistrict: [''],
      ward: [''],
      pensionAddress: ['', Validators.required],
      vdc: [''],

      pensionRetireOffice: ['', Validators.required],
      pensionRetireNep: ['', Validators.required],
      pensionAmountPerMonth: ['', Validators.required],
      pensionSchemeCode: ['', Validators.required],
      pensionDateNep: ['', Validators.required],
      pensionEndDateNep: [''],

      sanketNo: [''],
      pensionPhoneNo: [
        '',
        [Validators.required, Validators.pattern(/^9[87]\d{8}$/)],
      ],
      pensionEmail: ['', [Validators.required, Validators.email]],
      panNumber: [''],
      citizenshipNo: [''],
      nationalId: ['', Validators.required],

      mainBankCode: ['', Validators.required],
      pensionBankCode: ['', Validators.required],

      pensionPaidUpTo: [''],
      pensionLastSetDate: [''],
      pensionLastSetAmount: ['0'],
      pensionSubPensioner: ['1'],
      pensionDeathDateNep: [''],

      pensionSubPNo: ['', Validators.required],
      pensionSubNameNep: ['', Validators.required],
      pensionSubNameEng: ['', Validators.required],

      presentDate: [''],
      year75Date: [''],
      year85Date: [''],
      year60Date: [''],

      otherTypeCode: ['6', Validators.required],
      festivalMonth: [6, Validators.required],
      isIncrement: [1, Validators.required],

      pensionIncrementPercentage: [100, Validators.required],
      pensionReceivePercentage: [100, Validators.required],
      insuranceAmount: ['0'],
      pensionMaritalStatus: [1, Validators.required],
      pensionRemarks: [''],
      pensionStatus: [1, Validators.required],
      nationalIdStatus: [0],
      virtualPresenceStatus: [0, Validators.required],
      messageMedium: [null, Validators.required],
      stage: [0],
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
    ]).subscribe({
      next: ([
        pensionerTypeData,
        genderData,
        mainBankData,
        otherTypeData,
        relationData,
      ]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.otherTypeList = otherTypeData;
        this.relationList = relationData;
        this.isLoading = false;
      },
    });
  }

  onPensionerTypeChange() {
    const type = this.subPensionFormDirect.get('pensionTypeCode')?.value;
    if (!type) return;
    this.subPensionFormDirect.reset({
      pensionTypeCode: this.subPensionFormDirect.get('pensionTypeCode')?.value,
      otherTypeCode: this.subPensionFormDirect.get('otherTypeCode')?.value,
      festivalMonth: this.subPensionFormDirect.get('festivalMonth')?.value,
      isIncrement: this.subPensionFormDirect.get('isIncrement')?.value,
      insuranceAmount: this.subPensionFormDirect.get('insuranceAmount')?.value,
      pensionIncrementPercentage: this.subPensionFormDirect.get(
        'pensionIncrementPercentage'
      )?.value,
      pensionReceivePercentage: this.subPensionFormDirect.get(
        'pensionReceivePercentage'
      )?.value,
      pensionMaritalStatus: this.subPensionFormDirect.get(
        'pensionMaritalStatus'
      )?.value,
      pensionStatus: this.subPensionFormDirect.get('pensionStatus')?.value,
    });
    this.pensionerCategoryList = [];
    this.pensionerLevelList = [];
    this.pensionerPostList = [];
    this.subPensionerSchemeList = [];
    this.subPensionFormDirect.get('pensionCategoryCode')?.setValue('');
    this.subPensionFormDirect.get('pensionLevelCode')?.setValue('');
    this.subPensionFormDirect.get('pensionPostCode')?.setValue('');
    this.subPensionFormDirect.get('pensionSchemecode')?.setValue('');
    this.getPensionerCategoriesSchemesAndLevelsByType(type);
    const is_online = this.pensionerTypeList.find((item) => item.code === type);
    this.isOnline = is_online ? is_online.is_online : null;
  }

  private getPensionerCategoriesSchemesAndLevelsByType(type: string) {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerCategoriesByType(type),
      this.pensionerLevelService.getActiveSummariesByType(type),
      this.pensionerSchemeService.getActiveSummaries(),
    ]).subscribe({
      next: ([categoryData, levelData, schemeData]) => {
        this.pensionerCategoryList = categoryData;
        this.pensionerLevelList = levelData;
        this.subPensionerSchemeList = schemeData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  loadPensionerPost() {
    const category = this.subPensionFormDirect.get(
      'pensionCategoryCode'
    )?.value;
    const level = this.subPensionFormDirect.get('pensionLevelCode')?.value;
    if (!category || !level) return;

    this.pensionerPostList = [];
    this.subPensionFormDirect.get('pensionPostCode')?.setValue('');
    this.getPensionerPostByCategoryAndLevel(category, level);
  }

  private getPensionerPostByCategoryAndLevel(category: string, level: string) {
    this.isLoading = true;
    this.pensionerPostService
      .getActiveSummariesByCategoryAndLevel(category, level)
      .subscribe({
        next: (data) => {
          this.pensionerPostList = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }

  searchWithPIDNumber() {
    const pisNo = this.subPensionFormDirect.get('pensionNo')?.value;
    if (!pisNo) return;

    this.isLoading = true;
    this.pensionerRegistrationService.searchWithPIDNumber(pisNo).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.subPensionFormDirect, {
          ...data,
          retireDateNep: this.cleanDateOnly(data.retireDateNep),
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  cleanDateOnly(value: string): string {
    return value?.match(/^\d{4}\/\d{2}\/\d{2}/)?.[0] || '';
  }

  onMainBankChange() {
    const bank = this.subPensionFormDirect.get('mainBankCode')?.value;
    if (!bank) return;

    this.bankBranchList = [];
    this.subPensionFormDirect.get('penionBankCode')?.setValue('');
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
    const control = this.subPensionFormDirect.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveSubPensioner() {
    this.isLoading = true;
    this.pensionerRegistrationService
      .saveSubPensioner(this.subPensionFormDirect.value)
      .subscribe({
        next: (data) => {
          this.utilsService.openSnackBar(data.message);
          this.isLoading = false;
          this.router.navigate(['/sub-pensioner-list-direct']);
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/sub-pensioner-list-direct']);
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
          (existingFile) =>
            existingFile.name === file.name && existingFile.size === file.size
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
