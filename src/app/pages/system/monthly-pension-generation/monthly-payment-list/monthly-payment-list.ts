import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { Router } from '@angular/router';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '../../../../_services/utils.service';
import { ForwardDialog } from '../../../../shared/forward-dialog/forward-dialog';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { MatDialog } from '@angular/material/dialog';
import { BackwardDialog } from '../../../../shared/backward-dialog/backward-dialog';
import { ApproveDialog } from '../../../../shared/approve-dialog/approve-dialog';
import { VoucherService } from '../../../../_services/voucher.service';

@Component({
  selector: 'app-monthly-payment-list',
  imports: [SharedModule],
  templateUrl: './monthly-payment-list.html',
  styleUrl: './monthly-payment-list.css',
})
export class MonthlyPaymentList {
  isLoading = false;
  userRole: any;
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'statement_date', 'voucher_type', 'start_date', 'end_date', 'status', 'stage', 'note', 'Action'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private liveAnnouncer: LiveAnnouncer,
    private voucherService: VoucherService,
    public utilsService: UtilsService,
  ) {
    this.userRole = sessionStorage.getItem('USER_ROLE');
  }

  applyFilter(input: HTMLInputElement) {
    const filterValue = input.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.isLoading = true;
    this.voucherService.getMonthlyVoucherTransactions().subscribe({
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

  openAddMonthlyPensionGenerationPage() {
    this.router.navigate(['monthly-pension-generate']);
  }

  openUpdateMonthlyPensionGenerationPage(id: number) {
    this.router.navigate([`monthly-pension-generate/${id}`]);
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
      if (result == 'Save') this.getAll();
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
      if (result == 'Save') this.getAll();
    });
  }

  showApproveDialog(forwardId: any) {
    const dialogRef = this.dialog.open(ApproveDialog, {
      ...defaultDialogConfig,
      width: '400px',
      data: {
        forwardId: forwardId,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') this.getAll();
    });
  }
}
