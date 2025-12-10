import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';
import { VoucherService } from '../../../../_services/voucher.service';
import { ForwardDialog } from '../../../../shared/forward-dialog/forward-dialog';
import { BackwardDialog } from '../../../../shared/backward-dialog/backward-dialog';
import { ApproveDialog } from '../../../../shared/approve-dialog/approve-dialog';
import { LetterPrintDialog } from '../letter-print-dialog/letter-print-dialog';
import { ReportService } from '../../../../_services/report.service';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-voucher-calculation-list',
  imports: [SharedModule],
  templateUrl: './voucher-calculation-list.html',
  styleUrl: './voucher-calculation-list.css',
})
export class VoucherCalculationList {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  userRole: any;
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'pensionId', 'voucherNo', 'calculationType', 'startDate', 'endDate', 'stage', 'note', 'action'];
  tableColumnNamesMain = [
    'sn',
    'pensionId',
    'nameNep',
    'nameEng',
    'pensionDateNep',
    'currentPension',
    'scheme',
    'bank',
    'status',
    'stage',
    'mainOrSub',
    'action',
  ];
  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private pensionerRegistrationService: PensionerRegistrationService,
    private voucherService: VoucherService,
    public utilsService: UtilsService,
    private reportService: ReportService,
    private router: Router,
  ) {
    this.searchForm = this.fb.group({ subPNo: ['', Validators.required] });
    this.userRole = sessionStorage.getItem('USER_ROLE');
  }

  // applyFilter(input: HTMLInputElement) {
  //   const filterValue = input.value;
  //   this.dataSourced.filter = filterValue.trim().toLowerCase();
  // }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    this.processRouteParameters();
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('pensionId');
      if (idParam) {
        this.searchForm.get('subPNo')?.setValue(idParam);
        this.getDataForPensionId();
      }
    });
  }

  getDataForPensionId() {
    this.dataSourceMain = new MatTableDataSource<any>();
    this.dataSourceSub = new MatTableDataSource<any>();
    const pensionId = this.searchForm.get('subPNo')?.value;
    if (!pensionId) return;

    this.getPensionerInfoBySubPNo(pensionId);
    this.getAdjustmentVoucherTransactionsForPensioner();
  }

  private getPensionerInfoBySubPNo(subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerInfoBySubPNo(subPNo).subscribe({
      next: (data) => {
        this.dataSourceMain = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getAdjustmentVoucherTransactionsForPensioner() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.voucherService.getAdjustmentTransactionsForPensioner(subPNo).subscribe({
      next: (data) => {
        this.dataSourceSub = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  openAddVoucherCalculationPage(subPNo: string) {
    if (!this.dataSourceMain) return;

    this.isLoading = true;
    this.pensionerRegistrationService.hasPermissionOverPensioner(subPNo).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.router.navigate([`/add-voucher-calculation/${subPNo}`]);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  openUpdateVoucherCalculationPage(id: number, subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.hasPermissionOverPensioner(subPNo).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.router.navigate([`/update-voucher-calculation/${id}`]);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  showForwardDialog(masterId: number, stageCode: number, forwardId: any) {
    const dialogRef = this.dialog.open(ForwardDialog, {
      ...defaultDialogConfig,
      width: '700px',
      data: {
        masterId: masterId,
        formTypeId: 1,
        sourceStage: stageCode,
        forwardId: forwardId,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') this.getAdjustmentVoucherTransactionsForPensioner();
    });
  }

  showBackwardDialog(forwardId: any, stageCode: number) {
    const dialogRef = this.dialog.open(BackwardDialog, {
      ...defaultDialogConfig,
      width: '700px',
      data: {
        forwardId: forwardId,
        sourceStage: stageCode,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') this.getAdjustmentVoucherTransactionsForPensioner();
    });
  }

  showApproveDialog(forwardId: any, id: number, subPNo: string) {
    const dialogRef = this.dialog.open(ApproveDialog, {
      ...defaultDialogConfig,
      width: '400px',
      data: {
        forwardId: forwardId,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getAdjustmentVoucherTransactionsForPensioner();
        this.openLetterPrintDialog(id, subPNo);
      }
    });
  }

  showDeleteConfirmDialog(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      ...defaultDialogConfig,
      width: '400px',
      data: { message: 'के तपाई विवरण Delete गर्न चाहनुहुन्छ ?' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Yes') {
        this.isLoading = true;
        this.voucherService.deleteVoucherTransaction(id).subscribe({
          next: (data) => {
            this.utilsService.openSnackBar(data.message);
            this.getAdjustmentVoucherTransactionsForPensioner();
            this.isLoading = false;
          },
          error: (err) => {
            this.utilsService.handleError(err);
            this.isLoading = false;
          },
        });
      }
    });
  }

  showVoidConfirmDialog(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      ...defaultDialogConfig,
      width: '400px',
      data: { message: 'के तपाई विवरण Void गर्न चाहनुहुन्छ ?' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Yes') {
        this.isLoading = true;
        this.voucherService.voidVoucherTransaction(id).subscribe({
          next: (data) => {
            this.utilsService.openSnackBar(data.message);
            this.getAdjustmentVoucherTransactionsForPensioner();
            this.isLoading = false;
          },
          error: (err) => {
            this.utilsService.handleError(err);
            this.isLoading = false;
          },
        });
      }
    });
  }

  loadPreviewReport(id: number) {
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

  openLetterPrintDialog(id: number, subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.hasPermissionOverPensioner(subPNo).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.dialog.open(LetterPrintDialog, {
          ...defaultDialogConfig,
          width: '500px',
          data: {
            id: id,
          },
        });
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
