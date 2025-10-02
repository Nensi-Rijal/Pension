import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MainPensionerService } from '../../../../../_services/main-pensioner.service';
import { SubPensionerService } from '../../../../../_services/sub-pensioner.service';
import { UtilsService } from '../../../../../_services/utils.service';
import { SharedModule } from '../../../../../shared/shared-module';

@Component({
  selector: 'app-sub-pensioner-list-direct',
   imports: [SharedModule],
  templateUrl: './sub-pensioner-list-direct.html',
  styleUrl: './sub-pensioner-list-direct.css'
})
export class SubPensionerListDirect  {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'subPensionId', 'subNameNep', 'subNameEng', 'scheme',  'status','stage', 'action'];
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
    'action'
  ];
  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private mainPensionerService: MainPensionerService,
    private subPensionerService: SubPensionerService,
    private utilsService: UtilsService,
    private router: Router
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
    this.mainPensionerService.getMainPensionerByPensionId(pensionId).subscribe({
      next: (data) => {
        // console.log(data);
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
    this.subPensionerService.getSubPensionersByPensionId(pensionId).subscribe({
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

  addNewPension() {
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!this.dataSourceMain) return;

    this.router.navigate([`/sub-pensioner-registration-direct`]);
  }

  openEdit(id: number) {}
}

