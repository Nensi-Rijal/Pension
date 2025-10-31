import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { AddPensionerBlockRelease } from '../add-pensioner-block-release/add-pensioner-block-release';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';

@Component({
  selector: 'app-pensioner-block-release-list',
  imports: [SharedModule],
  templateUrl: './pensioner-block-release-list.html',
  styleUrl: './pensioner-block-release-list.css',
})
export class PensionerBlockReleaseList {
  isLoading = false;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'organization', 'date', 'type', 'remarks', 'action'];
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
  ) {
    this.searchForm = this.fb.group({ subPNo: ['', Validators.required] });
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    //
  }

  getDataForPensionId() {
    this.dataSourceMain = new MatTableDataSource<any>();
    this.dataSourceSub = new MatTableDataSource<any>();
    const pensionId = this.searchForm.get('subPNo')?.value;
    if (!pensionId) return;

    this.getPensionerInfoBySubPNo(pensionId);
    this.getBlockReleaseForPensioner();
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

  private getBlockReleaseForPensioner() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;
    this.isLoading = true;
    this.pensionerRegistrationService.getAllBlockReleaseForPensioner(subPNo).subscribe({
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

  openEditDialog(id: number, subPNo: string) {
    const titleText = 'Update Pensioner Block/Release';
    this.showDialogAdd(id, titleText, true, subPNo);
  }

  openSaveDialog(subPNo: string): void {
    const titleText = 'New Pensioner Block/Release';
    this.showDialogAdd(null, titleText, false, subPNo);
  }

  showDialogAdd(id: number | null, titleText: String, isEdit: boolean, subPNo: string): void {
    const dialogRef = this.dialog.open(AddPensionerBlockRelease, {
      ...defaultDialogConfig,
      width: '60vw',
      data: {
        editId: id,
        isEdit,
        titleText,
        subPNo,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getBlockReleaseForPensioner();
      }
    });
  }
}
