import { Component, ViewChild } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../../shared/shared-module';
import { UtilsService } from '../../../../services/utils.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-pensioner-list',
  imports: [SharedModule, MatMenuModule],
  templateUrl: './main-pensioner-list.component.html',
  styleUrl: './main-pensioner-list.component.css',
})
export class MainPensionerListComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'office_name_eng', 'office_name_nep', 'district_name', 'office_type_name', 'office_code', 'status', 'Action'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    // private officeService: OfficeService,
    private utilsService: UtilsService,
    private router: Router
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
    // this.isLoading = true;
    // this.officeService.getallOfficeData().subscribe({
    //   next: (data) => {
    //     console.log(data);
    //     this.dataSource = new MatTableDataSource<any>(data);
    //     this.isLoading = false;
    //   },
    //   error: (err) => {
    //     this.isLoading = false;
    //     this.utilsService.handleError(err);
    //   },
    // });
  }

  addNewPension(){
    this.router.navigate(['/add-main-pensioners']);
  }

  openEdit(id:number){

  }
}
