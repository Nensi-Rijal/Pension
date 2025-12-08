import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { ReportService } from '../../../../_services/report.service';
import { Router } from '@angular/router';
import { AddBankTransfer } from '../add-bank-transfer/add-bank-transfer';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';

@Component({
  selector: 'app-bank-transfer-list',
  imports: [SharedModule],
  templateUrl: './bank-transfer-list.html',
  styleUrl: './bank-transfer-list.css',
})
export class BankTransferList {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'transferBy', 'transferDate', 'oldBank', 'oldBankBranch', 'newBank', 'newBankBranch'];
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
    private dialog: MatDialog,
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
    private reportService: ReportService,
    private router: Router,
  ) {
    this.searchForm = this.fb.group({ subPNo: ['', Validators.required] });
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

  ngOnInit(): void {}

  getDataForPensionId() {
    this.dataSourceMain = new MatTableDataSource<any>();
    this.dataSourceSub = new MatTableDataSource<any>();
    const pensionId = this.searchForm.get('subPNo')?.value;
    if (!pensionId) return;

    this.getPensionerInfoBySubPNo(pensionId);
    this.getPensionerBankTransferLogs();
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

  private getPensionerBankTransferLogs() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerBankTransferLogs(subPNo).subscribe({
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

  openSaveDialog(subPNo: string, nameNep: string, mainBank: string, bankBranch: string): void {
    this.titleText = 'Add Bank Transfer';
    this.showDialogAdd(subPNo, nameNep, mainBank, bankBranch);
  }

  showDialogAdd(subPNo: string, nameNep: string, mainBank: string, bankBranch: string): void {
    const dialogRef = this.dialog.open(AddBankTransfer, {
      ...defaultDialogConfig,
      width: '800px',
      data: {
        subPNo,
        nameNep,
        mainBank,
        bankBranch,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getPensionerBankTransferLogs();
      }
    });
  }
}
