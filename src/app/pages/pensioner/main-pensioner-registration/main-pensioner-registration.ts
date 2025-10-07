import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SharedModule } from '../../../shared/shared-module';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';
import { CommonService } from '../../../_services/common.service';
import { UtilsService } from '../../../_services/utils.service';
import { PensionerLevelService } from '../../../_services/pensioner-level.service';
import { PensionerPostService } from '../../../_services/pensioner-post.service';
import { forkJoin } from 'rxjs';
import { OfficeService } from '../../../_services/offices.service';
import { PensionerSchemeService } from '../../../_services/pensioner-scheme.service';

interface District {
  code: string;
  name: string;
}
interface Bank {
  code: string;
  name: string;
}
interface Branch {
  code: string;
  name: string;
  bankCode: string;
  districtCode: string;
}

@Component({
  selector: 'app-main-pensioner-registration',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './main-pensioner-registration.html',
  styleUrl: './main-pensioner-registration.css',
})
export class MainPensionerRegistration implements OnInit {
  currentStep = 1;
  totalSteps = 9;
  pensionerRegistrationForm!: FormGroup;
  availableDistricts: District[] = [];
  availableBanks: Bank[] = [];
  availableBranches: Branch[] = [];
  uploadedFiles: File[] = [];
  isDragOver = false;
  isSaving = false;
  isGeneratingVoucher = false;
  isProcessing = false;
  isLoading = false;
  isOnline = false;

  pensionerTypeList: any[] = [];
  pensionerCategoryList: any[] = [];
  pensionerSchemeList: any[] = [];
  pensionerLevelList: any[] = [];
  pensionerPostList: any[] = [];
  provinceList: any[] = [];
  districtList: any[] = [];
  palikaList: any[] = [];
  genderList: any[] = [];
  mainBankList: any[] = [];
  bankBranchList: any[] = [];
  otherTypeList: any[] = [];
  statusList = [
    { value: '1-Active', id: 1 },
    { value: '2-Inactive', id: 2 },
  ];

  presenceModes = [
    { value: 'Physical', id: 0 },
    { value: 'Virtual', id: 1 },
  ];

  messageMediums = [
    { value: 'SMS', id: 1 },
    { value: 'Email', id: 2 },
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
    private router: Router,
    private mainPensionerService: PensionerRegistrationService,
    private commonService: CommonService,
    private pensionerLevelService: PensionerLevelService,
    private pensionerPostService: PensionerPostService,
    private pensionerSchemeService: PensionerSchemeService,
    private officeService: OfficeService,
    private utilsService: UtilsService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.pensionerRegistrationForm.reset;
    this.loadInitialData();
  }

  private initializeForm(): void {
    this.pensionerRegistrationForm = this.fb.group({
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
      pensionProvince: ['', Validators.required],
      pensionDistrict: ['', Validators.required],
      ward: ['', Validators.required],
      pensionAddress: [''],
      vdc: ['', Validators.required],

      pensionRetireOffice: ['', Validators.required],
      pensionRetireNep: ['', Validators.required],
      pensionAmountPerMonth: ['', Validators.required],
      pensionSchemeCode: ['', Validators.required],
      pensionDateNep: ['', Validators.required],
      pensionEndDateNep: [''],

      sanketNo: [''],
      pensionPhoneNo: [
        '',
        [Validators.required, Validators.pattern(/^\d{10}$/)],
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
      pensionSubPensioner: ['0'],
      pensionDeathDateNep: [''],

      pensionSubPNo: [''],
      pensionSubNameNep: [''],
      pensionSubNameEng: [''],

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

  cleanDateOnly(value: string): string {
    return value?.match(/^\d{4}\/\d{2}\/\d{2}/)?.[0] || '';
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerTypes(),
      this.commonService.getAllProvince(),
      this.commonService.getAllGenders(),
      this.officeService.getMainBanks(),
      this.commonService.getActivePensionerOtherTypes(),
    ]).subscribe({
      next: ([
        pensionerTypeData,
        provinceData,
        genderData,
        mainBankData,
        otherTypeData,
      ]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.provinceList = provinceData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.otherTypeList = otherTypeData;
        this.isLoading = false;
      },
    });
  }

  onPensionerTypeChange() {
    const type = this.pensionerRegistrationForm.get('pensionTypeCode')?.value;
    if (!type) return;
    this.pensionerRegistrationForm.reset({
      pensionTypeCode:
        this.pensionerRegistrationForm.get('pensionTypeCode')?.value,
      otherTypeCode: this.pensionerRegistrationForm.get('otherTypeCode')?.value,
      festivalMonth: this.pensionerRegistrationForm.get('festivalMonth')?.value,
      isIncrement: this.pensionerRegistrationForm.get('isIncrement')?.value,
      insuranceAmount:
        this.pensionerRegistrationForm.get('insuranceAmount')?.value,
      pensionIncrementPercentage: this.pensionerRegistrationForm.get(
        'pensionIncrementPercentage'
      )?.value,
      pensionReceivePercentage: this.pensionerRegistrationForm.get(
        'pensionReceivePercentage'
      )?.value,
      pensionMaritalStatus: this.pensionerRegistrationForm.get(
        'pensionMaritalStatus'
      )?.value,
      pensionStatus: this.pensionerRegistrationForm.get('pensionStatus')?.value,
    });
    this.pensionerCategoryList = [];
    this.pensionerLevelList = [];
    this.pensionerPostList = [];
    this.pensionerSchemeList = [];
    this.pensionerRegistrationForm.get('pensionCategoryCode')?.setValue('');
    this.pensionerRegistrationForm.get('pensionLevelCode')?.setValue('');
    this.pensionerRegistrationForm.get('pensionPostCode')?.setValue('');
    this.pensionerRegistrationForm.get('pensionSchemecode')?.setValue('');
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
        this.pensionerSchemeList = schemeData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  loadPensionerPost() {
    const category = this.pensionerRegistrationForm.get(
      'pensionCategoryCode'
    )?.value;
    const level = this.pensionerRegistrationForm.get('pensionLevelCode')?.value;
    if (!category || !level) return;

    this.pensionerPostList = [];
    this.pensionerRegistrationForm.get('pensionPostCode')?.setValue('');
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

  onProvinceChange() {
    const province =
      this.pensionerRegistrationForm.get('pensionProvince')?.value;
    if (!province) return;

    this.districtList = [];
    this.palikaList = [];
    this.pensionerRegistrationForm.get('pensionDistrict')?.setValue('');
    this.pensionerRegistrationForm.get('vdc')?.setValue('');
    this.getDistrictsByProvince(province);
  }

  private getDistrictsByProvince(province: string) {
    this.isLoading = true;
    this.commonService.getDistrictsByProvince(province).subscribe({
      next: (data) => {
        this.districtList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onDistrictChange() {
    const district =
      this.pensionerRegistrationForm.get('pensionDistrict')?.value;
    if (!district) return;

    this.palikaList = [];
    this.pensionerRegistrationForm.get('vdc')?.setValue('');
    this.getPalikaByDistrict(district);
  }

  private getPalikaByDistrict(district: string) {
    this.isLoading = true;
    this.commonService.getPalikaByDistrict(district).subscribe({
      next: (data) => {
        this.palikaList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onMainBankChange() {
    const bank = this.pensionerRegistrationForm.get('mainBankCode')?.value;
    if (!bank) return;

    this.bankBranchList = [];
    this.pensionerRegistrationForm.get('pensionBankCode')?.setValue('');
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

  searchWithPIDNumber() {
    const pisNo = this.pensionerRegistrationForm.get('pensionNo')?.value;
    if (!pisNo) return;

    this.isLoading = true;
    this.mainPensionerService.searchWithPIDNumber(pisNo).subscribe({
      next: (data) => {
        const patchedData = { ...data };

        if (data.pensionRetireNep) {
          patchedData.pensionRetireNep = this.cleanDateOnly(
            data.pensionRetireNep
          );
        }

        this.utilsService.patchFormValues(
          this.pensionerRegistrationForm,
          patchedData
        );
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  searchWithPisNumber() {
    const pisNo = this.pensionerRegistrationForm.get('sanketNo')?.value;
    if (!pisNo) return;

    this.isLoading = true;
    this.mainPensionerService.searchWithPisNumber(pisNo).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.pensionerRegistrationForm, data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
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

  // --- Dynamic bank branch load ---
  onBankChange(): void {
    const bankCode =
      this.pensionerRegistrationForm.get('pensionBankCode')?.value;
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.pensionerRegistrationForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveMainPensioner() {
    this.isLoading = true;
    this.mainPensionerService
      .saveMainPensioner(this.pensionerRegistrationForm.value)
      .subscribe({
        next: (data) => {
          this.utilsService.openSnackBar(data.message);
          this.isLoading = false;
          this.router.navigate(['/main-pensioners-registration']);
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }

  // onSubmit(): void {
  //   if (this.pensionerRegistrationForm.invalid) return;
  //   this.isSaving = true;
  //   this.isProcessing = true;

  //   const formFields = this.pensionerRegistrationForm.value;
  //   const formData = new FormData();
  //   Object.entries(formFields).forEach(([key, value]) => {
  //     if (value !== undefined && value !== null)
  //       formData.append(key, value as any);
  //   });
  //   this.uploadedFiles.forEach((file) => formData.append('documents', file));

  //   this.mainPensionerService.saveMainPensioner(formData).subscribe({
  //     next: () => {
  //       this.isSaving = false;
  //       this.isProcessing = false;
  //       alert('Pensioner registered successfully!');
  //       this.router.navigate(['/dashboard']);
  //     },
  //     error: (err) => {
  //       this.isSaving = false;
  //       this.isProcessing = false;
  //       alert('Registration failed: ' + (err.error?.message || err.message));
  //     },
  //   });
  // }

  // onGenerateVoucher(): void {
  //   const pensionId = this.pensionerRegistrationForm.get('pensionId')?.value;
  //   if (!pensionId) {
  //     alert('Pension ID required');
  //     return;
  //   }
  //   this.isGeneratingVoucher = true;
  //   this.isProcessing = true;
  //   this.pensionerService.downloadVoucher(pensionId).subscribe({
  //     next: (blob) => {
  //       const url = window.URL.createObjectURL(blob);
  //       const a = document.createElement('a');
  //       a.href = url;
  //       a.download = `voucher-${pensionId}.pdf`;
  //       a.click();
  //       window.URL.revokeObjectURL(url);
  //       this.isGeneratingVoucher = false;
  //       this.isProcessing = false;
  //     },
  //     error: () => {
  //       this.isGeneratingVoucher = false;
  //       this.isProcessing = false;
  //       alert('Voucher download failed');
  //     },
  //   });
  // }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }
}
