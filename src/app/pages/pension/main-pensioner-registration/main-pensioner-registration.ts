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
import { MainPensionerService } from '../../../services/main-pensioner.service';
import { CommonService } from '../../../services/common.service';
import { UtilsService } from '../../../services/utils.service';
import { PensionerLevelService } from '../../../services/pensioner-level.service';
import { PensionerPostService } from '../../../services/pensioner-post.service';
import { forkJoin } from 'rxjs';
import { OfficeService } from '../../../services/offices.service';
import { PensionerSchemeService } from '../../../services/pensioner-scheme.service';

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

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private mainPensionerService: MainPensionerService,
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
    this.loadInitialData();
  }

  private initializeForm(): void {
    this.pensionerRegistrationForm = this.fb.group({
      pensionId: ['', Validators.required],
      panNo: [''],
      sanketNo: ['', Validators.required],
      type: ['', Validators.required],
      category: ['', Validators.required],
      post: ['', Validators.required],
      level: ['', Validators.required],
      nameNep: ['', Validators.required],
      gender: ['', Validators.required],
      nameEng: ['', Validators.required],
      dateOfBirth: [''],
      province: [''],
      district: [''],
      wardNo: [''],
      toleName: [''],
      localLevel: [''],
      phoneNo: ['', [Validators.pattern(/^\d{10}$/)]],
      retiredOffice: [''],
      retiredDate: ['', Validators.required],
      pensionAmount: ['', Validators.required],
      pensionScheme: ['', Validators.required],
      pensionStartDate: ['', Validators.required],
      endDate: [''],
      panNumber: [''],
      citizenshipNo: [''],
      nationalId: [''],
      bankName: [''],
      bankBranch: [''],
      calculationUpto: ['', Validators.required],
      festivalMonth: [''],
      newPensionAmt: ['', Validators.required],
      newPenStartDate: ['', Validators.required],
      status: ['Active', Validators.required],
      increment: [''],
      insuranceAmount: [''],
      remarks: [''],
    });
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerTypes(),
      this.commonService.getAllProvince(),
      this.commonService.getAllGenders(),
      this.officeService.getMainBanks(),
    ]).subscribe({
      next: ([pensionerTypeData, provinceData, genderData, mainBankData]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.provinceList = provinceData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.isLoading = false;
      },
    });
  }

  onPensionerTypeChange() {
    const type = this.pensionerRegistrationForm.get('type')?.value;
    if (!type) return;

    this.pensionerCategoryList = [];
    this.pensionerLevelList = [];
    this.pensionerPostList = [];
    this.pensionerSchemeList = [];
    this.pensionerRegistrationForm.get('category')?.setValue('');
    this.pensionerRegistrationForm.get('level')?.setValue('');
    this.pensionerRegistrationForm.get('post')?.setValue('');
    this.pensionerRegistrationForm.get('pensionScheme')?.setValue('');

    this.getPensionerCategoriesSchemesAndLevelsByType(type);
  }

  private getPensionerCategoriesSchemesAndLevelsByType(type: string) {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerCategoriesByType(type),
      this.pensionerLevelService.getActiveSummariesByType(type),
      this.pensionerSchemeService.getActiveSummariesByType(type),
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
    const category = this.pensionerRegistrationForm.get('category')?.value;
    const level = this.pensionerRegistrationForm.get('level')?.value;
    if (!category || !level) return;

    this.pensionerPostList = [];
    this.pensionerRegistrationForm.get('post')?.setValue('');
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
    const province = this.pensionerRegistrationForm.get('province')?.value;
    if (!province) return;

    this.districtList = [];
    this.palikaList = [];
    this.pensionerRegistrationForm.get('district')?.setValue('');
    this.pensionerRegistrationForm.get('localLevel')?.setValue('');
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
    const district = this.pensionerRegistrationForm.get('district')?.value;
    if (!district) return;

    this.palikaList = [];
    this.pensionerRegistrationForm.get('localLevel')?.setValue('');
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
    const bank = this.pensionerRegistrationForm.get('bankName')?.value;
    if (!bank) return;

    this.bankBranchList = [];
    this.pensionerRegistrationForm.get('bankBranch')?.setValue('');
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
    const bankCode = this.pensionerRegistrationForm.get('bankName')?.value;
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
          this.router.navigate(['/main-pensioners']);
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
