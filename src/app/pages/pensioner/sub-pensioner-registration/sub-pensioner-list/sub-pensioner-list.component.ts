import { Component, ViewChild } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../../shared/shared-module';

import { Router } from '@angular/router';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sub-pensioner-list',
  imports: [SharedModule, CommonModule],
  templateUrl: './sub-pensioner-list.component.html',
  styleUrl: './sub-pensioner-list.component.css',
})
export class SubPensionerListComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'subPensionId', 'subNameNep', 'subNameEng', 'scheme', 'status', 'stage', 'action'];
  tableColumnNamesMain = [
    'sn',
    'pensionId',
    'nameNep',
    'nameEng',
    'retiredOffice',
    'retiredDate',
    'currentPension',
    'scheme',
    'bank',
    'status',
    'stage',
    'action',
  ];
  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
    private router: Router,
  ) {
    this.searchForm = this.fb.group({ pensionId: ['', Validators.required] });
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
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!pensionId) return;

    this.getMainPensionerInfo(pensionId);
    this.getAllSubPensionersByPensionId(pensionId);
  }

  private getMainPensionerInfo(pensionId: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.getMainPensionerByPensionId(pensionId).subscribe({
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

  private getAllSubPensionersByPensionId(pensionId: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.getSubPensionersByPensionNo(pensionId).subscribe({
      next: (data) => {
        this.dataSourceSub = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }

  addNewSubPension(pensionNo: string) {
    // const pensionId = this.searchForm.get('pensionId')?.value;
    // if (!pensionId || !this.dataSourceMain) return;

    this.isLoading = true;
    this.pensionerRegistrationService.hasPermissionOverPensioner(pensionNo).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.router.navigate([`/add-sub-pensioners/${pensionNo}`]);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  openVoucherCalculationPage(subPno: string) {
    this.router.navigate([`/voucher-calculation/${subPno}`]);
  }

  openEdit(id: number, subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.hasPermissionOverPensioner(subPNo).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.router.navigate([`/update-sub-pensioners/${id}`]);
      },
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }
}
