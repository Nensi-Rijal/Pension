import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

import { forkJoin } from 'rxjs';

import { SharedModule } from '../../../shared/shared-module';
import { CommonService } from '../../../_services/common.service';
import { OfficeService } from '../../../_services/offices.service';
import { PensionerSchemeService } from '../../../_services/pensioner-scheme.service';
import { SubPensionerService } from '../../../_services/sub-pensioner.service';
import { UtilsService } from '../../../_services/utils.service';
import { MainPensionerService } from '../../../_services/main-pensioner.service';
import { PensionerPostService } from '../../../_services/pensioner-post.service';
import { PensionerLevelService } from '../../../_services/pensioner-level.service';

@Component({
  selector: 'app-sub-pensioner-registration',
  imports: [SharedModule],
  templateUrl: './sub-pensioner-registration.html',
  styleUrl: './sub-pensioner-registration.css',
})
export class SubPensionerRegistration implements OnInit {
  subPensionForm!: FormGroup;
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
  otherTypeList:any[]=[];
  relationList:any[]=[];
  statusList = [
  { value: "1-Active", id: 1 },
  { value: "2-Inactive", id: 2 }
];

maritalStatusList =[
  { value: "1-Marrige", id: 1 },
  { value: "2-Single", id: 2 }
];

isIncrementList =[
  { value: "1-Yes", id: 1 },
  { value: "2-Fixed", id: 2 }
];

festivalMonthList =[
  { value: "01-Baisakh", id: 1 },
  { value: "02-Jestha", id: 2 },
  { value: "03-Ashadh", id: 3},
  { value: "04-Shrawan", id: 4 },
  { value: "05-Bhadra", id: 5 },
  { value: "06-Ashwin", id: 6 },
  { value: "07-Kartik", id: 7 },
  { value: "08-Mangsir", id: 8 },
  { value: "09-Poush", id: 9 },
  { value: "10-Magh", id: 10 },
  { value: "11-Falgun", id: 11 },
  { value: "12-Chaitra", id: 12 }
]

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private subPensionerService: SubPensionerService,
    private pensionerSchemeService: PensionerSchemeService,
    private pensionerLevelService:PensionerLevelService,
    private commonService: CommonService,
    private officeService: OfficeService,
    private utilsService: UtilsService,
    private pensionerPostService:PensionerPostService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.processRouteParameters();
  }

  private initializeForm(): void {
    this.subPensionForm = this.fb.group({
      type: ['', Validators.required],
      category: ['', Validators.required],
      post: ['', Validators.required],
      level: ['', Validators.required],
      pensionId: ['', Validators.required],
      subPensionId: [''],
      pstartDate: ['', Validators.required],
      subNameNep: ['', Validators.required],
      subNameEng: ['', Validators.required],
      endDate: [''],
      gender: ['', Validators.required],
      relation: ['', Validators.required],
      panNo: [''],
      citizenshipNo: [''],
      nationalId: [''],
      address: [''],
      dateOfBirth: [''],
      pensionScheme: [''],
      pensionAmount: ['', Validators.required],
      bankName: [''],
      bankBranch: [''],
      district: [],
      phoneNo: [''],
      calculationUpto: [''],
      newPenAmt: ['', Validators.required],   
      disableMarried: [''],
      newPenStartDate: [''],
      otherType:['6', Validators.required],
      festivalMonth: [6,Validators.required],
      isIncrement: [1, Validators.required],
      insuranceAmount: ['0'],
      incrementPercent:['', Validators.required],
      receivePercent:['', Validators.required],
      Maritalstatus:[1, Validators.required],
      remarks: [''],
      status: [1, Validators.required],
    });
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('pensionId');
      if (idParam) {
        this.subPensionForm.get('pensionId')?.setValue(idParam);
      } else {
        this.utilsService.openSnackBar('PensionId is missing');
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
    ]).subscribe({
      next: ([pensionerTypeData, genderData, mainBankData,otherTypeData]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.otherTypeList=otherTypeData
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
    this.subPensionerService
      .saveSubPensioner(this.subPensionForm.value)
      .subscribe({
        next: (data) => {
          this.utilsService.openSnackBar(data.message);
          this.isLoading = false;
          this.router.navigate(['/sub-pensioners']);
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
