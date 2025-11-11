import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReportService } from '../../../_services/report.service';
import { UtilsService } from '../../../_services/utils.service';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';

@Component({
  selector: 'app-pensioner-statement-report',
  imports: [SharedModule],
  templateUrl: './pensioner-statement-report.html',
  styleUrl: './pensioner-statement-report.css',
})
export class PensionerStatementReport implements OnInit {
  isLoading = false;
  reportForm: FormGroup;
  pensionerList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private pensionerRegistrationService: PensionerRegistrationService,
    private reportService: ReportService,
    private utilsService: UtilsService,
  ) {
    this.reportForm = this.fb.group({
      reportName: ['pension-statement-report', Validators.required],
      pensionSubPNo: ['', Validators.required],
      dateNep: ['', Validators.required],
      reportFormat: ['pdf', Validators.required],
    });

    this.reportForm.get('dateNep')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.getActivePensioners();
  }

  private getActivePensioners() {
    this.isLoading = true;
    this.pensionerRegistrationService.getActivePensioners().subscribe({
      next: (data) => {
        this.pensionerList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  loadReport() {
    const reportFormat = this.reportForm.get('reportFormat')?.value;
    this.isLoading = true;
    this.reportService.getReport(this.reportForm.value).subscribe({
      next: (data) => {
        this.utilsService.processReportContent(data, reportFormat);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
