import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VoucherService } from '../../../../_services/voucher.service';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';
import { PensionerSchemeService } from '../../../../_services/pensioner-scheme.service';
import { ReportService } from '../../../../_services/report.service';
import { MatTableDataSource } from '@angular/material/table';
import { AddPensionerDocument } from '../../pensioner-document/add-pensioner-document/add-pensioner-document';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-add-voucher-calculation',
  imports: [SharedModule],
  templateUrl: './add-voucher-calculation.html',
  styleUrl: './add-voucher-calculation.css',
})
export class AddVoucherCalculation {
  pensionerNotFound = false;
  calculationResult: any = null;
  transactionData: any[] = []; // For the transaction history table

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

  dataSource = new MatTableDataSource<any>();
  transactionDetailColumns: string[] = [
    'startDate',
    'endDate',
    'receivableAmt',
    'receiveAmt',
    'difference',
    'totalDifference',
    'increment',
    'period',
    'periodType',
  ];

  constructor(
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private voucherService: VoucherService,
    private schemeService: PensionerSchemeService,
    private pensionerRegistrationService: PensionerRegistrationService,
    public utilsService: UtilsService,
    private reportService: ReportService,
  ) {
    this.entryForm = this.fb.group({
      master: this.fb.group({
        id: [''],
        pensionSubPNo: ['', Validators.required],
        schemeCode: ['', Validators.required],
        voucherNo: [''],
        voucherType: [1, Validators.required], // 1 = Adjustment
        calculationTypeCode: ['', Validators.required],
        pensionAmount: ['', Validators.required],
        statementDate: ['', Validators.required],
        startDate: ['', Validators.required],
        endDate: ['', Validators.required],
        status: [1, Validators.required],
        stage: [1, Validators.required],
        fiscalYear: [],
        note: [null],
        forwardId: [null],
        userIds: [''],
        continue: [false, Validators.required],
        // extra fields
        calculationFromDate: [''],
        calculationToDate: [''],
        newPensionStartDate: [''],
        newPensionEndDate: [''],
        newPensionAmount: [''],
        year60Date: [''],
        year75Date: [''],
        year85Date: [''],
        calculationAmount: [''],
        totalAdjustmentAmt: [''],
        totalPaymentAmt: [''],
        tax: [null, Validators.required],
        statementAmount: [''],
        transferToGovtAdj: [0],
        paymentFromBankAc: [0],
        additionalPayAmount: [''],
        nominee: [''],
        newSchemeCode: [''],
        remarks: [''],
      }),
      details: this.fb.array([]),
    });
  }

  get master() {
    return this.entryForm.get('master') as FormGroup;
  }

  get details() {
    return this.entryForm.get('details') as FormArray;
  }

  get calculationTypeCode() {
    return this.master.get('calculationTypeCode')?.value;
  }

  ngOnInit(): void {
    this.processRouteParameters();
    this.loadInitialData();

    if (!this.isEdit) this.master.get('statementDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const pensionerIdParam = params.get('pensionId');
      const idParam = params.get('id');
      if (pensionerIdParam) {
        this.subPNo = pensionerIdParam;
        this.master.get('pensionSubPNo')?.setValue(pensionerIdParam);
        this.getPensionerInfoBySubPNo(pensionerIdParam);
      } else if (idParam) {
        this.isEdit = true;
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
      this.commonService.getActivePensionCalculationType(),
      this.schemeService.getActiveSummaries(),
      this.commonService.getMonthlyLastDate(sessionStorage.getItem('CURRENT_DATE_NEP')!),
    ]).subscribe({
      next: ([calculationTypeData, schemeData, dateData]) => {
        this.calculationTypes = calculationTypeData;
        this.schemeTypes = schemeData;
        this.master.get('endDate')?.setValue(dateData.lastDate);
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
        this.master.get('pensionAmount')?.setValue(this.pensionerInfo.pension_amount_per_month);
        this.master.get('startDate')?.setValue(this.pensionerInfo.pension_date_nep);
        this.master.get('schemeCode')?.setValue(this.pensionerInfo.pension_scheme_code);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getById() {
    this.isLoading = true;
    this.voucherService.getVoucherInfoById(this.editId).subscribe({
      next: (data) => {
        this.transactionInfo = data;
        this.subPNo = data.master.pensionSubPNo;
        this.utilsService.patchFormValues(this.master, data.master);
        this.transactionData = data.details;
        this.dataSource = new MatTableDataSource<any>(this.transactionData);
        this.getPensionerInfoBySubPNo(data.master.pensionSubPNo);
        this.fillTransactionDetailsTable(this.transactionData);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onSchemeChange() {
    let pensionAmount = Number(this.master.get('pensionAmount')?.value);

    const currentSchemeCode = this.master.get('schemeCode')?.value;
    const currentScheme = this.schemeTypes.filter((x) => x.code == currentSchemeCode)[0];
    const newAmount = pensionAmount + (pensionAmount * currentScheme.increment_percent) / 100;
    this.master.get('pensionAmount')?.setValue(Number(newAmount.toFixed(2)));
  }

  calculate() {
    this.isLoading = true;
    this.voucherService.calculateAdjustment(this.master.value).subscribe({
      next: (data) => {
        this.transactionInfo = data;
        this.utilsService.patchFormValues(this.master, data.master);
        this.master.get('startDate')?.setValue(data.master.nextStartDate);
        this.master.get('endDate')?.setValue(this.lastDateOfMonth);

        const isContinue = this.master.get('continue')?.value;
        if (isContinue) {
          this.transactionData = [...this.transactionData, ...data.details];
        } else {
          this.transactionData = data.details;
        }
        this.dataSource = new MatTableDataSource<any>(this.transactionData);
        this.fillTransactionDetailsTable(this.transactionData);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private fillTransactionDetailsTable(data: any) {
    this.details.clear();
    data.map((item: any) => {
      this.details.push(this.createTransactionDetailRow(item));
    });
    this.entryForm.setControl('details', this.details);
  }

  private createTransactionDetailRow(item: any = {}): FormGroup {
    return this.fb.group({
      id: new FormControl(item.id),
      pensionSubPNo: new FormControl(item.pensionSubPNo),
      masterId: new FormControl(item.masterId),
      fiscalYear: new FormControl(item.fiscalYear),
      startDate: new FormControl(item.startDate),
      endDate: new FormControl(item.endDate),
      period: new FormControl(item.period),
      periodType: new FormControl(item.periodType),
      receivableAmount: new FormControl(item.receivableAmount),
      receiveAmount: new FormControl(item.receiveAmount),
      difference: new FormControl(item.difference),
      increment: new FormControl(item.increment),
      tax: new FormControl(item.tax),
      totalAmount: new FormControl(item.totalAmount),
    });
  }

  applyReceiveAmount(index: number) {
    const detailRow = this.details.at(index);
    console.log('detailRow', detailRow.value);
    const receivableAmount = Number(detailRow.get('receivableAmount')?.value);
    const receiveAmount = Number(detailRow.get('receiveAmount')?.value ?? '0');
    const periodType = detailRow.get('periodType')?.value;
    const period = detailRow.get('period')?.value;

    const multiplier = periodType == 1 ? 1 : period;
    const difference = receivableAmount - receiveAmount;
    const totalAmount = difference * multiplier;

    detailRow.get('difference')?.setValue(Number(difference.toFixed(2)));
    detailRow.get('totalAmount')?.setValue(Number(totalAmount.toFixed(2)));

    this.calculateAmounts();
  }

  calculateAmounts() {
    let calculationAmount = 0;
    this.details.controls.forEach((x) => {
      calculationAmount += Number(x.get('totalAmount')?.value ?? '0');
    });
    this.master.get('calculationAmount')?.setValue(calculationAmount);

    const adjustmentAmt = Number(this.master.get('totalAdjustmentAmt')?.value ?? '0');
    const paymentAmt = calculationAmount + adjustmentAmt;
    this.master.get('totalPaymentAmt')?.setValue(paymentAmt);

    const tax = Number(this.master.get('tax')?.value ?? '0');
    this.master.get('tax')?.setValue(null);
    // this.master.get('tax')?.setValue(tax);

    const additionalPayAmount = paymentAmt - tax;
    this.master.get('additionalPayAmount')?.setValue(additionalPayAmount);
  }

  calculateTax() {
    const totalPaymentAmt = Number(this.master.get('totalPaymentAmt')?.value ?? '0');

    this.isLoading = true;
    this.voucherService.getVoucherTaxAmount(this.subPNo!, totalPaymentAmt).subscribe({
      next: (data) => {
        const taxAmt = data.taxAmount;
        this.master.get('tax')?.setValue(taxAmt);
        const additionalPayAmount = totalPaymentAmt - taxAmt;
        this.master.get('additionalPayAmount')?.setValue(additionalPayAmount);

        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onStatementAmtChange() {
    this.master.get('paymentFromBankAc')?.setValue(0);
    this.master.get('transferToGovtAdj')?.setValue(0);
  }

  applyTransferToGovtAmtChange() {
    const statementAmt = Number(this.master.get('statementAmount')?.value ?? '0');
    const transferToGovtAmt = Number(this.master.get('transferToGovtAdj')?.value ?? '0');
    // const paymentFromBankAmt = Number(this.master.get('paymentFromBankAc')?.value?? '0');

    if (transferToGovtAmt > statementAmt) {
      this.utilsService.openSnackBar('This Amount Cannot Be Greater than Statement Amount');
      return;
    }

    const paymentFromBankAmt = statementAmt - transferToGovtAmt;
    this.master.get('paymentFromBankAc')?.setValue(paymentFromBankAmt);
  }

  applyPaymentFromBankAmtChange() {
    const statementAmt = Number(this.master.get('statementAmount')?.value ?? '0');
    const paymentFromBankAmt = Number(this.master.get('paymentFromBankAc')?.value ?? '0');

    if (paymentFromBankAmt > statementAmt) {
      this.utilsService.openSnackBar('This Amount Cannot Be Greater than Statement Amount');
      return;
    }

    const transferToGovtAdj = statementAmt - paymentFromBankAmt;
    this.master.get('transferToGovtAdj')?.setValue(transferToGovtAdj);
  }

  private isStatementAmountValid() {
    const statementAmt = Number(this.master.get('statementAmount')?.value ?? '0');
    const paymentFromBankAmt = Number(this.master.get('paymentFromBankAc')?.value ?? '0');
    const transferToGovtAmt = Number(this.master.get('transferToGovtAdj')?.value ?? '0');

    if (statementAmt == paymentFromBankAmt + transferToGovtAmt) return true;

    return false;
  }

  saveTransaction() {
    if (!this.isStatementAmountValid()) {
      this.utilsService.openSnackBar('स्टेटमेन्ट रकमसँग पेन्सन समायोजनमा ट्रान्सफर रकम र अर्को खाताबाट हुने भुक्तानी रकम मिलेन');
      return;
    }

    if (!this.transactionInfo) return;
    const data = this.entryForm.value;
    this.isLoading = true;
    this.voucherService.saveAdjustmentVoucherTransaction(data).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        // this.isLoading = false;
        this.loadPreviewReport(data.id);
        this.router.navigate([`voucher-calculation/${this.subPNo}`]);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private loadPreviewReport(id: number) {
    const data = { recordId: id, reportName: 'adjustment-voucher-preview', reportFormat: 'pdf' };
    this.isLoading = true;
    this.reportService.getReport(data).subscribe({
      next: (data) => {
        this.utilsService.processReportContent(data, 'pdf');
        this.isLoading = false;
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
    // this.pensionerInfo = true;
    // this.pensionerNotFound = false;
    this.calculationResult = null;
    this.transactionData = [];
    this.isLoading = false;
  }

  showDocumentUploadDialog(): void {
    if (!this.pensionerInfo) return;

    const dialogRef = this.dialog.open(AddPensionerDocument, {
      ...defaultDialogConfig,
      width: '60vw',
      data: {
        id: null,
        isEdit: false,
        titleText: 'Upload Pensioner Document',
        subPNo: this.pensionerInfo.pension_subpno,
        nameNep: this.pensionerInfo.name_nep,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.getPensionerInfoBySubPNo(this.subPNo!);
    });
  }
}
