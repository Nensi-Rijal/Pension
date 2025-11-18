import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { CommonService } from '../../../../_services/common.service';
import { UtilsService } from '../../../../_services/utils.service';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { SharedModule } from '../../../../shared/shared-module';
import { PensionIncrementService } from '../../../../_services/pension-increment.service';
import { AddPensionIncrement } from '../add-pension-increment/add-pension-increment';

@Component({
  selector: 'app-pension-increment-list',
  imports: [SharedModule, MatMenuModule, CommonModule],
  templateUrl: './pension-increment-list.html',
  styleUrl: './pension-increment-list.css',
})
export class PensionIncrementList implements OnInit {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'code', 'type', 'category', 'level', 'post', 'scheme', 'date', 'amount', 'status', 'action'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private utilsService: UtilsService,
    private pensionIncrementService: PensionIncrementService,
    private commonSercice: CommonService,
  ) {}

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
    this.pensionIncrementService.getAll().subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }

  openSaveDialog(): void {
    this.editId = '';
    this.titleText = 'Add Pension Increment';
    this.isEdit = false;
    this.showDialogAdd(null, this.titleText, this.isEdit);
  }

  openEditDialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update Pension Increment';
    this.isEdit = true;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  showDialogAdd(id: number | null, titleText: String, isEdit: boolean): void {
    const dialogRef = this.dialog.open(AddPensionIncrement, {
      ...defaultDialogConfig,
      width: '65vw',
      data: {
        id: id,
        isEdit: isEdit,
        titleText: titleText,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getAll();
      }
    });
  }
}
