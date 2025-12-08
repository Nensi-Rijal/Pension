import { Component, ViewChild } from '@angular/core';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../../shared/shared-module';
import { UtilsService } from '../../../../_services/utils.service';
import { Router } from '@angular/router';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-main-pensioner-list',
  imports: [SharedModule],
  templateUrl: './main-pensioner-list.component.html',
  styleUrl: './main-pensioner-list.component.css',
})
export class MainPensionerListComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  userRole: any;
  searchForm: FormGroup;
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = [
    'sn',
    'pNo',
    'pNameNep',
    'pNameEng',
    'pRetireOffice',
    'pRetireNep',
    'pensionAmount',
    'pSchemeCode',
    'bankCode',
    'isDocument',
    'status',
    'action',
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private mainPensionerService: PensionerRegistrationService,
    private utilsService: UtilsService,
    private router: Router,
  ) {
    this.searchForm = this.fb.group({
      subPNo: ['', Validators.required],
    });

    this.userRole = sessionStorage.getItem('USER_ROLE');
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

  getMainPensionersByPensionNumber() {
    const subPNo = this.searchForm.get('subPNo')?.value;
    if (!subPNo) return;

    this.isLoading = true;
    this.mainPensionerService.getMainPensionerByPensionId(subPNo).subscribe({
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
    this.router.navigate(['/add-main-pensioners']);
  }

  openVoucherCalculationPage(subPno: string) {
    this.router.navigate([`/voucher-calculation/${subPno}`]);
  }

  openEdit(id: number) {
    this.router.navigate([`/update-main-pensioners/${id}`]);
  }

  getEditHistory(id: number) {
    this.isLoading = true;
    this.mainPensionerService.getEditHistory(id).subscribe({
      next: (data) => {
        console.log(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
