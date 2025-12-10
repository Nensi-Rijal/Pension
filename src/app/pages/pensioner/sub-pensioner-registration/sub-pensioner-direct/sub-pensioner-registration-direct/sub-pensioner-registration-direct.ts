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
import { NidService } from '../../../../../_services/nid.service';
import { NidDetails } from '../../../nid-details/nid-details';
import { defaultDialogConfig } from '../../../../../_configs/default_dialog_config';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-sub-pensioner-registration-direct',
  imports: [SharedModule],
  templateUrl: './sub-pensioner-registration-direct.html',
  styleUrl: './sub-pensioner-registration-direct.css',
})
export class SubPensionerRegistrationDirect implements OnInit {
  subPensionFormDirect!: FormGroup;
  isLoading = false;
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
    private dialog: MatDialog,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private pensionerRegistrationService: PensionerRegistrationService,
    private pensionerSchemeService: PensionerSchemeService,
    private pensionerLevelService: PensionerLevelService,
    private commonService: CommonService,
    private officeService: OfficeService,
    private nidService: NidService,
    public utilsService: UtilsService,
    private pensionerPostService: PensionerPostService,
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.processRouteParameters();

    this.subPensionFormDirect.get('nationalId')?.valueChanges.subscribe((value) => {
      this.isNidVerified = false;
    });
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.isEdit = true;
        // this.isNidVerified = true;
        this.editId = idParam;
        this.getById();
      }
    });
  }

  private initializeForm(): void {
    this.subPensionFormDirect = this.fb.group({
      id: [''],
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
      pensionPhoneNo: ['', [Validators.required, Validators.pattern(/^9[87]\d{8}$/)]],
      pensionEmail: ['', [Validators.required, Validators.email]],
      panNumber: [''],
      citizenshipNo: [''],
      nationalId: [''],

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
      next: ([pensionerTypeData, genderData, mainBankData, otherTypeData, relationData]) => {
        this.pensionerTypeList = pensionerTypeData;
        this.genderList = genderData;
        this.mainBankList = mainBankData;
        this.otherTypeList = otherTypeData;
        this.relationList = relationData;
        this.isLoading = false;
      },
    });
  }

  private getById() {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.subPensionFormDirect, data);
        this.getPensionerCategoriesSchemesAndLevelsByType(data.pensionTypeCode);
        this.getPensionerPostByCategoryAndLevel(data.pensionCategoryCode, data.pensionLevelCode);
        this.getBankBranchesByMainBank(data.mainBankCode);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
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
      pensionIncrementPercentage: this.subPensionFormDirect.get('pensionIncrementPercentage')?.value,
      pensionReceivePercentage: this.subPensionFormDirect.get('pensionReceivePercentage')?.value,
      pensionMaritalStatus: this.subPensionFormDirect.get('pensionMaritalStatus')?.value,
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
    const category = this.subPensionFormDirect.get('pensionCategoryCode')?.value;
    const level = this.subPensionFormDirect.get('pensionLevelCode')?.value;
    if (!category || !level) return;

    this.pensionerPostList = [];
    this.subPensionFormDirect.get('pensionPostCode')?.setValue('');
    this.getPensionerPostByCategoryAndLevel(category, level);
  }

  private getPensionerPostByCategoryAndLevel(category: string, level: string) {
    this.isLoading = true;
    this.pensionerPostService.getActiveSummariesByCategoryAndLevel(category, level).subscribe({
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
          pensionRetireNep: this.cleanDateOnly(data.pensionRetireNep),
          pensionDeathDateNep: this.cleanDateOnly(data.pensionRetireNep),
          pensionDobNep: this.cleanDateOnly(data.pensionDobNep),
          pensionDateNep: this.cleanDateOnly(data.pensionRetireNep),
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  // cleanDateOnly(value: string): string {
  //   return value?.match(/^\d{4}\/\d{2}\/\d{2}/)?.[0] || '';
  // }

  cleanDateOnly(value: string): string {
    const cleanedDate = value?.match(/^\d{4}\/\d{2}\/\d{2}/)?.[0] || '';
    const parts = cleanedDate.split('/');
    return `${parts[0]}-${parts[1]}-${parts[2]}`;
  }

  get otherTypeCode() {
    return this.subPensionFormDirect.get('otherTypeCode')?.value;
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

  verifyNid() {
    const nid = this.subPensionFormDirect.get('nationalId')?.value;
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
    const control = this.subPensionFormDirect.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveSubPensioner() {
    this.isLoading = true;
    this.pensionerRegistrationService.saveDirectSubPensioner(this.subPensionFormDirect.value).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        if (this.isEdit) {
          this.router.navigate(['/sub-pensioner-list-direct']);
        } else {
          const subPNo = this.subPensionFormDirect.get('pensionSubPNo')?.value;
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
    this.router.navigate(['/sub-pensioner-list-direct']);
  }
}
