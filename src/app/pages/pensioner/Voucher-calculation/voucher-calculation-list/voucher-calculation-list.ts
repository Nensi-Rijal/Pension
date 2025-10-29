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
import { AddVoucherCalculation } from '../add-voucher-calculation/add-voucher-calculation';
import { VoucherService } from '../../../../_services/voucher.service';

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
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'pensionId', 'calculationType', 'startDate', 'endDate', 'status', 'stage', 'action'];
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
    private utilsService: UtilsService,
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
    this.getVoucherTransactionsForPensioner();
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

  private getVoucherTransactionsForPensioner() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.voucherService.getTransactionsForPensioner(subPNo).subscribe({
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

  loadPage(subPNo: string) {
    if (!this.dataSourceMain) return;

    this.router.navigate([`/add-voucher-calculation/${subPNo}`]);
  }

  openEdit(id: number, subPNo: string, nameNep: string) {
    this.editId = id;
    this.titleText = 'Update Voucher Calculation';
    this.isEdit = true;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit, subPNo, nameNep);
  }

  openSaveDialog(subPNo: string, nameNep: string): void {
    this.editId = '';
    this.titleText = 'New Voucher Calculations';
    this.isEdit = false;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit, subPNo, nameNep);
  }

  showDialogAdd(id: string, titleText: String, isEdit: boolean, subPNo: string, nameNep: string): void {
    const dialogRef = this.dialog.open(AddVoucherCalculation, {
      ...defaultDialogConfig,
      width: '60vw',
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
        this.getVoucherTransactionsForPensioner();
      }
    });
  }
}
