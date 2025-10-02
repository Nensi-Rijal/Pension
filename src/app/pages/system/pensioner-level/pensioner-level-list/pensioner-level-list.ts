import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { AddPensionerLevel } from '../add-pensioner-level/add-pensioner-level';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatDialog } from '@angular/material/dialog';
import { UtilsService } from '../../../../_services/utils.service';
import { PensionerLevelService } from '../../../../_services/pensioner-level.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pensioner-level-list',
  imports: [SharedModule,CommonModule],
  templateUrl: './pensioner-level-list.html',
  styleUrl: './pensioner-level-list.css',
})
export class PensionerLevelList {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = [
    'sn',
    'type',
    'code',
    'nameNep',
    'nameEng',
    'status',
    'Action',
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private pensionerLevelService: PensionerLevelService,
    private utilsService: UtilsService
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
    this.pensionerLevelService.getAllPensionerLevelDetails().subscribe({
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

  openSaveDialog(): void {
    this.editId = '';
    this.titleText = 'Add Pensioner Level';
    this.isEdit = false;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  openEditDialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update Pensioner Level';
    this.isEdit = true;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  showDialogAdd(id: string, titleText: String, isEdit: boolean): void {
    const dialogRef = this.dialog.open(AddPensionerLevel, {
      ...defaultDialogConfig,
      width: '60vw',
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
