import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VoucherService } from '../../../../_services/voucher.service';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';
import { PensionerSchemeService } from '../../../../_services/pensioner-scheme.service';

@Component({
  selector: 'app-add-voucher-calculation',
  imports: [SharedModule],
  templateUrl: './add-voucher-calculation.html',
  styleUrl: './add-voucher-calculation.css',
})
export class AddVoucherCalculation {
  // UI State
  isCalculating = false;
  isProcessing = false;

  pensionerNotFound = false;
  calculationResult: any = null;
  transactionData: any[] = []; // For the transaction history table
  calculatedAmounts = {
    // For readonly final amount fields
    calculationAmount: 0,
    totalAdjustmentAmt: 0,
    totalPaymentAmt: 0,
    statementAmount: 0,
  };

  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  subPNo: string | null = null;
  pensionerInfo: any;
  calculationTypes: any[] = [];
  schemeTypes: any[] = [];
  lastDateOfMonth: any;
  transactionInfo: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private voucherService: VoucherService,
    private schemeService: PensionerSchemeService,
    private pensionerRegistrationService: PensionerRegistrationService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      voucherNo: [''],
      voucherType: [1, Validators.required], // 1 = Adjustment
      calculationTypeCode: ['', Validators.required],
      pensionAmount: ['', Validators.required],
      statementDate: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      continue: [false, Validators.required],
      // extra fields
      calculationFromDate: [''],
      calculationToDate: [''],
      newPensionStartDate: [''],
      newPensionEndDate: [''],
      newPensionAmount: [''],
      age60Amount: [''],
      age75Amount: [''],
      age85Amount: [''],
      calculationAmount: [''],
      totalAdjustmentAmt: [''],
      totalPaymentAmt: [''],
      tax: [''],
      statementAmount: [''],
      transferToGovtAdj: [''],
      paymentFromBankAc: [''],
      additionalPayAmount: [''],
      nominee: [''],
      newSchemeCode: [''],
      remarks: [''],
    });

    this.entryForm.get('statementDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.processRouteParameters();
    this.loadInitialData();
    if (this.isEdit) {
      // this.getById();
    }
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('pensionId');
      if (idParam) {
        this.subPNo = idParam;
        this.entryForm.get('pensionSubPNo')?.setValue(idParam);
        this.getPensionerInfoBySubPNo(idParam);
      } else {
        this.utilsService.openSnackBar('PensionNo is missing');
      }
    });
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionCalculationType(),
      this.schemeService.getActiveSummaries(),
      this.commonService.getMonthlyLastDate(sessionStorage.getItem('CURRENT_DATE_NEP')!),
    ]).subscribe({
      next: ([calculationTypeData, schemeData, dateData]) => {
        this.calculationTypes = calculationTypeData;
        this.schemeTypes = schemeData;
        this.entryForm.get('endDate')?.setValue(dateData.lastDate);
        this.lastDateOfMonth = dateData.lastDate;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getPensionerInfoBySubPNo(subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerInfoBySubPNo(subPNo).subscribe({
      next: (data) => {
        this.pensionerInfo = data[0];
        this.entryForm.get('pensionAmount')?.setValue(this.pensionerInfo.pension_amount_per_month);
        this.entryForm.get('startDate')?.setValue(this.pensionerInfo.pension_date_nep);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  // private getById() {
  //   this.isLoading = true;
  //   this.pensionerRegistrationService
  //     .getPensionerBankById(this.editId)
  //     .subscribe({
  //       next: (data) => {
  //         this.utilsService.patchFormValues(this.entryForm, data);
  //         this.isLoading = false;
  //       },
  //       error: (err) => {
  //         this.utilsService.handleError(err);
  //         this.isLoading = false;
  //       },
  //     });
  // }

  calculate() {
    this.isLoading = true;
    this.voucherService.calculateAdjustment(this.entryForm.value).subscribe({
      next: (data) => {
        this.transactionInfo = data;
        this.utilsService.patchFormValues(this.entryForm, data.master);
        this.entryForm.get('startDate')?.setValue(data.master.nextStartDate);
        this.entryForm.get('endDate')?.setValue(this.lastDateOfMonth);

        const isContinue = this.entryForm.get('continue')?.value;
        if (isContinue) {
          this.transactionData = [...this.transactionData, ...data.details];
        } else {
          this.transactionData = data.details;
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  saveTransaction() {
    if (!this.transactionInfo) return;
    const data = { master: this.entryForm.value, details: this.transactionInfo.details };
    this.isLoading = true;
    this.voucherService.saveAdjustmentVoucherTransaction(data).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.router.navigate([`voucher-calculation/${this.subPNo}`]);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onCancel() {
    this.router.navigate([`voucher-calculation/${this.subPNo}`]);
  }

  onReset(): void {
    this.pensionerInfo = true;
    this.pensionerNotFound = false;
    this.calculationResult = null;
    this.transactionData = [];
    this.isCalculating = false;
    this.isProcessing = false;
  }

  // --- Download Voucher Statement as PDF ---
  onDownloadStatement(): void {
    if (!this.calculationResult?.voucherId) return;
  }
}
