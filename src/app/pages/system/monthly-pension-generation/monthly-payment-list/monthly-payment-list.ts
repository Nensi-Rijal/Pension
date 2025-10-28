import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { Router } from '@angular/router';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MonthlyPensionCalculationService } from '../../../../_services/monthly-pension-calculation.service';
import { UtilsService } from '../../../../_services/utils.service';

@Component({
  selector: 'app-monthly-payment-list',
  imports: [SharedModule],
  templateUrl: './monthly-payment-list.html',
  styleUrl: './monthly-payment-list.css',
})
export class MonthlyPaymentList {
  isLoading = false;
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = [
    'sn',
    'calculation_date',
    'year',
    'month',
    'calculation_type',
    'start_date',
    'end_date',
    'status',
    'Action',
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private router: Router,
    private liveAnnouncer: LiveAnnouncer,
    private monthlyPensionService: MonthlyPensionCalculationService,
    private utilsService: UtilsService,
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
    this.monthlyPensionService.getMasterList().subscribe({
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

  openAddMonthlyPensionGenerationPage() {
    this.router.navigate(['monthly-pension-generate']);
  }

  openUpdateMonthlyPensionGenerationPage(id: number) {
    this.router.navigate([`monthly-pension-generate/${id}`]);
  }
}
