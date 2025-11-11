import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { MatTableDataSource } from '@angular/material/table';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSort, Sort } from '@angular/material/sort';
import { MonthlyPensionCalculationService } from '../../../../_services/monthly-pension-calculation.service';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilsService } from '../../../../_services/utils.service';
import { PaymentService } from '../../../../_services/payment.service';
import { VoucherService } from '../../../../_services/voucher.service';
import { CommonService } from '../../../../_services/common.service';
import { OfficeService } from '../../../../_services/offices.service';

@Component({
  selector: 'app-add-dues-payment',
  imports: [SharedModule],
  templateUrl: './add-dues-payment.html',
  styleUrl: './add-dues-payment.css',
})
export class AddDuesPayment {
  isLoading = false;
  isEdit = false;
  masterId: any;
  dataSource = new MatTableDataSource<any>();
  payableAmountInfo: any[] = [];
  mainBanks: any[] = [];
  entryForm: FormGroup;
  tableColumnNames = ['sn', 'name', 'post', 'receivable', 'tax', 'total'];

  paymentTypes = [
    { id: 1, name: 'Monthly' },
    { id: 2, name: 'Adjustment' },
  ];

  monthList = [
    { id: 1, displayOrder: 10, name: '१ - वैशाख' },
    { id: 2, displayOrder: 11, name: '२ - जेठ' },
    { id: 3, displayOrder: 12, name: '३ - असार' },
    { id: 4, displayOrder: 1, name: '४ - श्रावण' },
    { id: 5, displayOrder: 2, name: '५ - भाद्र' },
    { id: 6, displayOrder: 3, name: '६ - असोज' },
    { id: 7, displayOrder: 4, name: '७ - कार्तिक' },
    { id: 8, displayOrder: 5, name: '८ - मंसिर' },
    { id: 9, displayOrder: 6, name: '९ - पौष' },
    { id: 10, displayOrder: 7, name: '१० - माघ' },
    { id: 11, displayOrder: 8, name: '११ - फाल्गुन' },
    { id: 12, displayOrder: 9, name: '१२ - चैत्र' },
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private voucherService: VoucherService,
    private officeService: OfficeService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      statementDate: ['', Validators.required],
      voucherType: [4, Validators.required],
      mainBankCode: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
    });

    this.entryForm.get('statementDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
    this.entryForm.get('endDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    this.getMainBanks();
    this.processRouteParameters();
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.isEdit = true;
        this.masterId = Number(idParam);
        this.getPaymentMasterById(Number(idParam));
        this.getPaymentDetailsByMaster(Number(idParam));
      }
    });
  }

  private getMainBanks() {
    this.isLoading = true;
    this.officeService.getMainBanks().subscribe({
      next: (data) => {
        this.mainBanks = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onBankChange() {
    this.dataSource = new MatTableDataSource<any>();
    this.payableAmountInfo = [];
  }

  private getPaymentMasterById(id: number) {
    this.isLoading = true;
    this.voucherService.getPaymentTransactionById(id).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getPaymentDetailsByMaster(masterId: number) {
    this.isLoading = true;
    this.voucherService.getPaymentDetailsByMaster(masterId).subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  viewTransactions() {
    this.getPayableAmountInfo();
  }

  private getPayableAmountInfo() {
    this.isLoading = true;
    this.voucherService.getPayableAmountInfo(this.entryForm.value).subscribe({
      next: (data) => {
        this.payableAmountInfo = data;
        this.dataSource = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  startPayment() {
    var data = { master: this.entryForm.value, details: this.payableAmountInfo };

    this.isLoading = true;
    this.voucherService.savePayment(data).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.router.navigate(['pension-payment']);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onCancel() {
    this.router.navigate(['pension-payment']);
  }
}
