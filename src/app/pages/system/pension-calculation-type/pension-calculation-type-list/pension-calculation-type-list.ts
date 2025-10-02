import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CommonService } from '../../../../_services/common.service';
import { UtilsService } from '../../../../_services/utils.service';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { SharedModule } from '../../../../shared/shared-module';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { AddPensionCalculationType } from '../add-pension-calculation-type/add-pension-calculation-type';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-pension-calculation-type-list',
    imports: [SharedModule, MatMenuModule,CommonModule],
  templateUrl: './pension-calculation-type-list.html',
  styleUrl: './pension-calculation-type-list.css'
})
export class PensionCalculationTypeList implements OnInit {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'code', 'name',  'status'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private utilsService: UtilsService,
    private commonSercice:CommonService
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
    this.commonSercice.getAllPensionCalculationType().subscribe({
      next: (data) => {
        console.log(data);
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
    this.titleText = 'Add pensioner Calculation type';
    this.isEdit = false;
     this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  openEditDialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update pensioner Calculation type';
    this.isEdit = true;
     this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }
    showDialogAdd(id: string, titleText: String, isEdit: boolean): void {
      const dialogRef = this.dialog.open(AddPensionCalculationType, {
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



