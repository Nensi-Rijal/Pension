import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { PensionerDocumentService } from '../../../../_services/pensioner-document.service';
import { UtilsService } from '../../../../_services/utils.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { AddPensionerDocument } from '../add-pensioner-document/add-pensioner-document';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';

@Component({
  selector: 'app-pensioner-document-list',
  imports: [SharedModule],
  templateUrl: './pensioner-document-list.html',
  styleUrl: './pensioner-document-list.css',
})
export class PensionerDocumentList {
  isLoading = false;
  pensionerInfo: any;
  searchForm: FormGroup;
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'fileName', 'fileType', 'Action'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private pensionerRegistrationService: PensionerRegistrationService,
    private pensionerDocumentService: PensionerDocumentService,
    private utilsService: UtilsService
  ) {
    this.searchForm = this.fb.group({
      subPNo: ['', Validators.required],
    });
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  loadData() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.getPensionerInfo(subPNo);
    this.getPensionerDocuments();
  }

  private getPensionerInfo(subPNo: string) {
    this.isLoading = true;
    this.pensionerRegistrationService
      .getPensionerInfoBySubPNo(subPNo)
      .subscribe({
        next: (data) => {
          this.pensionerInfo = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }

  private getPensionerDocuments() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.pensionerDocumentService.getDocumentsByPensioner(subPNo).subscribe({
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

  openDocumentInNewTab(id: number, fileType: string) {
    this.isLoading = true;
    this.pensionerDocumentService.downloadCaseDocument(id).subscribe({
      next: (data) => {
        const blob = new Blob([data], { type: fileType });
        const blobUrl = window.URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  openSaveDialog(): void {
    const titleText = 'Add Pensioner Document';
    this.showDialogAdd(null, titleText, false);
  }

  private showDialogAdd(
    id: number | null,
    titleText: String,
    isEdit: boolean
  ): void {
    const subPNo = this.searchForm.get('subPNo')?.value;
    const dialogRef = this.dialog.open(AddPensionerDocument, {
      ...defaultDialogConfig,
      width: '60vw',
      data: {
        id: id,
        isEdit: isEdit,
        titleText: titleText,
        subPNo: subPNo,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getPensionerDocuments();
      }
    });
  }
}
