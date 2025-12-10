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
import { NidService } from '../../../_services/nid.service';
import { MatDialog } from '@angular/material/dialog';
import { NidDetails } from '../nid-details/nid-details';
import { defaultDialogConfig } from '../../../_configs/default_dialog_config';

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
  isEdit = false;
  editId: any;
  isNidVerified = false;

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
    private dialog: MatDialog,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private pensionerRegistrationService: PensionerRegistrationService,
    private pensionerSchemeService: PensionerSchemeService,
    private commonService: CommonService,
    private officeService: OfficeService,
    private nidService: NidService,
    public utilsService: UtilsService,
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.processRouteParameters();

    this.subPensionForm.get('nationalId')?.valueChanges.subscribe((value) => {
      this.isNidVerified = false;
    });
  }

  get otherTypeCode() {
    return this.subPensionForm.get('otherTypeCode')?.value;
  }

  private initializeForm(): void {
    this.subPensionForm = this.fb.group({
      id: [''],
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
      nationalId: [''],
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
      const pensionIdParam = params.get('pensionId');
      const idParam = params.get('id');
      if (pensionIdParam) {
        this.subPensionForm.get('pensionNo')?.setValue(pensionIdParam);
        this.getMainPensionerInfo(pensionIdParam);
      } else if (idParam) {
        this.isEdit = true;
        // this.isNidVerified = true;
        this.editId = idParam;
        this.getById();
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

  private getById() {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.subPensionForm, data);
        this.getMainPensionerInfo(data.pensionNo);
        this.getBankBranchesByMainBank(data.mainBankCode);
        // this.isNidVerified = true;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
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

  verifyNid() {
    const nid = this.subPensionForm.get('nationalId')?.value;
    if (!nid) return;

    const dialogRef = this.dialog.open(NidDetails, {
      ...defaultDialogConfig,
      width: '60vw',
      data: {
        nid,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.isNidVerified = result;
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
        if (this.isEdit) {
          this.router.navigate(['/sub-pensioners-registration']);
        } else {
          const subPNo = this.subPensionForm.get('pensionSubPNo')?.value;
          this.router.navigate([`/add-voucher-calculation/${subPNo}`]);
        }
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
}
