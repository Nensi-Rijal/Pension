import { Component, OnInit, ViewChild } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilsService } from '../../../_services/utils.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MonthlyPensionCalculationService } from '../../../_services/monthly-pension-calculation.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-monthly-pension-generation',
  imports: [SharedModule],
  templateUrl: './monthly-pension-generation.html',
  styleUrl: './monthly-pension-generation.css',
})
export class MonthlyPensionGeneration implements OnInit {
  isLoading = false;
  isEdit = false;
  masterId: any;
  dataSource = new MatTableDataSource<any>();
  entryForm: FormGroup;
  tableColumnNames = ['sn', 'name', 'post', 'amount', 'increment', 'tax', 'total'];

  calculationTypes = [
    { id: 1, name: 'Monthly' },
    { id: 2, name: 'Increment' },
  ];

  monthList = [
    { id: 1, displayOrder: 10, name: '१ - वैशाख' },
    { id: 2, displayOrder: 11, name: '२ - जेठ' },
    { id: 3, displayOrder: 12, name: '३ - असार' },
    { id: 4, displayOrder: 1, name: '४ - श्रावण' },
    { id: 5, displayOrder: 2, name: '५ - भाद्र' },
    { id: 6, displayOrder: 3, name: '६ - असोज' },
    { id: 7, displayOrder: 4, name: '७ - कार्तिक' },
    { id: 8, displayOrder: 5, name: '८ - मंसिर' },
    { id: 9, displayOrder: 6, name: '९ - पौष' },
    { id: 10, displayOrder: 7, name: '१० - माघ' },
    { id: 11, displayOrder: 8, name: '११ - फाल्गुन' },
    { id: 12, displayOrder: 9, name: '१२ - चैत्र' },
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private monthlyCalculationService: MonthlyPensionCalculationService,
    private utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      month: ['', Validators.required],
      calculationType: ['', Validators.required],
      calculationDate: ['', Validators.required],
    });

    this.entryForm.get('calculationDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    this.processRouteParameters();
  }

  private processRouteParameters() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.isEdit = true;
        this.masterId = Number(idParam);
        this.getMasterById(Number(idParam));
        this.getDetailsByMaster(Number(idParam));
      }
    });
  }

  private getMasterById(id: number) {
    this.isLoading = true;
    this.monthlyCalculationService.getMasterById(id).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getDetailsByMaster(masterId: number) {
    this.isLoading = true;
    this.monthlyCalculationService.getMonthlyPensionDetailsByMaster(masterId).subscribe({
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

  calculate() {
    this.isLoading = true;
    this.monthlyCalculationService.generateMonthlyPension(this.entryForm.value).subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource<any>(data);
        if (data.length > 0) this.masterId = data[0].master_id;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  finalizeCalculation() {
    if (!this.masterId) return;

    this.isLoading = true;
    this.monthlyCalculationService.finalizeCalculation(this.masterId).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.router.navigate(['monthly-pension']);
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onCancel() {
    this.router.navigate(['monthly-pension']);
  }
}
