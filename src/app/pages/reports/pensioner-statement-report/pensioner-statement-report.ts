import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReportService } from '../../../_services/report.service';
import { UtilsService } from '../../../_services/utils.service';

@Component({
  selector: 'app-pensioner-statement-report',
  imports: [SharedModule],
  templateUrl: './pensioner-statement-report.html',
  styleUrl: './pensioner-statement-report.css',
})
export class PensionerStatementReport {
  isLoading = false;

  reportForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private reportService: ReportService,
    private utilsService: UtilsService,
  ) {
    this.reportForm = this.fb.group({
      reportName: ['pension-statement-report', Validators.required],
      pensionSubPNo: ['133003'],
      reportFormat: ['pdf', Validators.required],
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
