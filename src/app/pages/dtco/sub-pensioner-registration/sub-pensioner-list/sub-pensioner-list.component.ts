import { Component, ViewChild } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../../shared/shared-module';
import { UtilsService } from '../../../../services/utils.service';
import { Router } from '@angular/router';
import { SubPensionerService } from '../../../../services/sub-pensioner.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MainPensionerService } from '../../../../services/main-pensioner.service';

@Component({
  selector: 'app-sub-pensioner-list',
  imports: [SharedModule],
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

  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'subPensionId', 'nameNep', 'nameEng', 'Action'];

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

  ngOnInit(): void {}

  getDataForPensionId() {
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!pensionId) return;

    this.getMainPensionerInfo(pensionId);
    this.getAllSubPensionersByPensionId(pensionId);
  }

  private getMainPensionerInfo(pensionId: string) {
    this.isLoading = true;
    this.mainPensionerService.getMainPensionerByPensionId(pensionId).subscribe({
      next: (data) => {
        this.mainPensionerInfo = data;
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
        this.dataSource = new MatTableDataSource<any>(data);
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
    if (!pensionId || !this.mainPensionerInfo) return;

    this.router.navigate([`/add-sub-pensioners/${pensionId}`]);
  }

  openEdit(id: number) {}
}
