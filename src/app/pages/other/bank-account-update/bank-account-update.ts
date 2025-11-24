import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { defaultDialogConfig } from '../../../_configs/default_dialog_config';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../_services/utils.service';
import { SharedModule } from '../../../shared/shared-module';
import { AddBankAccount } from './add-bank-account/add-bank-account';
import { ReportService } from '../../../_services/report.service';

@Component({
  selector: 'app-bank-account-update',
  imports: [SharedModule],
  templateUrl: './bank-account-update.html',
  styleUrl: './bank-account-update.css',
})
export class BankAccountUpdate {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'id', 'updateDate', 'accountNo', 'status', 'stage', 'action'];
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
    this.getPensionerBankAccounts();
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

  private getPensionerBankAccounts() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerBankAccounts(subPNo).subscribe({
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

  loadPage() {
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!this.dataSourceMain) return;

    this.router.navigate([`/`]);
  }

  openEdit(id: number, subPNo: string, nameNep: string) {
    this.editId = id;
    this.titleText = 'Update Bank Account Registration';
    this.isEdit = true;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit, subPNo, nameNep);
  }

  openSaveDialog(subPNo: string, nameNep: string): void {
    this.editId = '';
    this.titleText = 'Add Bank Account Registration';
    this.isEdit = false;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit, subPNo, nameNep);
  }

  showDialogAdd(id: string, titleText: String, isEdit: boolean, subPNo: string, nameNep: string): void {
    const dialogRef = this.dialog.open(AddBankAccount, {
      ...defaultDialogConfig,
      width: '600px',
      data: {
        id: id,
        isEdit: isEdit,
        titleText: titleText,
        subPNo,
        nameNep,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getPensionerBankAccounts();
      }
    });
  }

  loadAnusuchi1(id: number) {
    var reportData = { recordId: 1, reportName: 'anusuchi-1', reportFormat: 'pdf' };
    this.isLoading = true;
    this.reportService.getReport(reportData).subscribe({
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

  loadAnusuchi4(id: number) {
    var reportData = { recordId: id, reportName: 'anusuchi-4', reportFormat: 'pdf' };
    this.isLoading = true;
    this.reportService.getReport(reportData).subscribe({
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
}
