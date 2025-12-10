import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { VoucherService } from '../../_services/voucher.service';
import { UtilsService } from '../../_services/utils.service';
import { ForwardDialog } from '../../shared/forward-dialog/forward-dialog';
import { defaultDialogConfig } from '../../_configs/default_dialog_config';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared-module';
import { BackwardDialog } from '../../shared/backward-dialog/backward-dialog';
import { ApproveDialog } from '../../shared/approve-dialog/approve-dialog';
import { MatTableDataSource } from '@angular/material/table';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Sort } from '@angular/material/sort';
import { ReportService } from '../../_services/report.service';
import { LetterPrintDialog } from '../../pages/pensioner/Voucher-calculation/letter-print-dialog/letter-print-dialog';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { AddBankToPmoNotice } from '../../pages/system/bank-to-pmo-notice/add-bank-to-pmo-notice/add-bank-to-pmo-notice';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  isLoading = false;
  roleName = sessionStorage.getItem('USER_ROLE');
  groupName: string | null = null;
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'voucher_type', 'voucher_no', 'statement_date', 'start_date', 'end_date', 'stage', 'note', 'Action'];

  forwardableRoles = [
    'PMO_CREATOR',
    'PMO_REVIEWER',
    'PMO_APPROVER',
    'BANK_REVIEWER',
    'BANK_APPROVER',
    'DTCO_CREATOR',
    'DTCO_REVIEWER',
    'DTCO_APPROVER',
  ];

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private liveAnnouncer: LiveAnnouncer,
    private route: ActivatedRoute,
    private voucherService: VoucherService,
    public utilsService: UtilsService,
    private reportService: ReportService,
  ) {
    this.roleName = sessionStorage.getItem('USER_ROLE');
    this.groupName = 'PMO';
  }

  ngOnInit(): void {
    if (this.roleName && this.forwardableRoles.includes(this.roleName)) this.getApprovalPendingVouchers();
  }

  backwardDataStyle(forwardId: number | null) {
    if (['PMO_CREATOR', 'DTCO_CREATOR'].includes(this.roleName!) && forwardId) {
      return 'bg-danger text-dark';
    } else {
      return '';
    }
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  openSearchWithPisPidPage() {
    this.router.navigate(['/search-with-pid-pis']);
  }

  openNoticeFromBanksPage() {
    this.router.navigate(['/notice-from-banks']);
  }

  showAddNoticeToBankDialog() {
    this.dialog.open(AddBankToPmoNotice, {
      ...defaultDialogConfig,
      width: '800px',
    });
  }

  private getApprovalPendingVouchers() {
    this.isLoading = true;
    this.voucherService.getApprovalPendingVouchers().subscribe({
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
      if (result == 'Save') this.getApprovalPendingVouchers();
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
      if (result == 'Save') this.getApprovalPendingVouchers();
    });
  }

  showApproveDialog(forwardId: any, id: number, voucherType: number) {
    const dialogRef = this.dialog.open(ApproveDialog, {
      ...defaultDialogConfig,
      width: '400px',
      data: {
        forwardId: forwardId,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getApprovalPendingVouchers();
        if (voucherType == 1 && this.roleName == 'PMO_APPROVER') this.openLetterPrintDialog(id);
      }
    });
  }

  backwardToDtco(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      ...defaultDialogConfig,
      width: '400px',
      data: { message: 'के तपाई विवरण Backward गर्न चाहनुहुन्छ ?' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Yes') {
        this.isLoading = true;
        this.voucherService.backwardToDtco(id).subscribe({
          next: (data) => {
            this.utilsService.openSnackBar(data.message);
            this.getApprovalPendingVouchers();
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

  loadPreviewReport(id: number, voucherType: number) {
    let reportName = '';
    if (voucherType == 1) reportName = 'adjustment-voucher-preview';
    const data = { recordId: id, reportName: reportName, reportFormat: 'pdf' };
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

  private openLetterPrintDialog(id: number) {
    this.dialog.open(LetterPrintDialog, {
      ...defaultDialogConfig,
      width: '500px',
      data: {
        id: id,
      },
    });
  }

  loadPage(linkPage: string) {
    this.router.navigate([linkPage], { relativeTo: this.route });
  }
}
