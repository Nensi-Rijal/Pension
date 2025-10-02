import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';
import { MatMenuModule } from '@angular/material/menu';
import { CommonService } from '../../../../_services/common.service';

@Component({
  selector: 'app-district-list',
  imports: [SharedModule, MatMenuModule],
  templateUrl: './district-list.html',
  styleUrl: './district-list.css'
})
export class DistrictList implements OnInit {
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
    this.commonSercice.getDistrictList().subscribe({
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
    this.titleText = 'Add Office';
    this.isEdit = false;
    
  }

  openEditDialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update Office';
    this.isEdit = true;
    
  }

  
  }




