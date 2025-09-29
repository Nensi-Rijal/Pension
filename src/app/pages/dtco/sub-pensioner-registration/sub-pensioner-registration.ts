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
import { SubPensionerService } from '../../../services/sub-pensioner.service';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../services/common.service';
import { OfficeService } from '../../../services/offices.service';
import { PensionerSchemeService } from '../../../services/pensioner-scheme.service';
import { UtilsService } from '../../../services/utils.service';
import { SharedModule } from '../../../shared/shared-module';

@Component({
  selector: 'app-sub-pensioner-registration',
  imports: [SharedModule],
  templateUrl: './sub-pensioner-registration.html',
  styleUrl: './sub-pensioner-registration.css',
})
export class SubPensionerRegistration implements OnInit {
  subPensionForm!: FormGroup;
  isLoading = false;

  pensionerTypeList: any[] = [];
  pensionerSchemeList: any[] = [];
  genderList: any[] = [];
  mainBankList: any[] = [];
  bankBranchList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private subPensionerService: SubPensionerService,
    private pensionerSchemeService: PensionerSchemeService,
    private commonService: CommonService,
    private officeService: OfficeService,
    private utilsService: UtilsService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.processRouteParameters();
  }

  private initializeForm(): void {
    this.subPensionForm = this.fb.group({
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
      pensionType: [''],
      pensionScheme: [''],
      pensionAmount: ['', Validators.required],
      bankName: [''],
      bankBranch: [''],
      district: [],
      phoneNo: [''],
      calculationUpto: [''],
      newPenAmt: ['', Validators.required],
      receivePercent: [''],
      remarks: [''],
      insuranceAmount: [''],
      disableMarried: [''],
      newPenStartDate: [''],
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
    ]).subscribe({
      next: ([pensionerTypeData, genderData, mainBankData]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.isLoading = false;
      },
    });
  }

  onPensionerTypeChange() {
    const type = this.subPensionForm.get('pensionType')?.value;
    if (!type) return;

    this.subPensionForm.get('pensionScheme')?.setValue('');
    this.pensionerSchemeList = [];
    this.getPensionShcemesByType(type);
  }

  private getPensionShcemesByType(type: string) {
    this.isLoading = true;
    this.pensionerSchemeService.getActiveSummariesByType(type).subscribe({
      next: (data) => {
        this.pensionerSchemeList = data;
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
    this.router.navigate(['/sub-pensioners']);
  }
}
