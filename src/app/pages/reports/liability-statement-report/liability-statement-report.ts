import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReportService } from '../../../_services/report.service';
import { UtilsService } from '../../../_services/utils.service';

@Component({
  selector: 'app-liability-statement-report',
  imports: [SharedModule],
  templateUrl: './liability-statement-report.html',
  styleUrl: './liability-statement-report.css',
})
export class LiabilityStatementReport {
  isLoading = false;
  reportForm: FormGroup;
  liabilityTypes = [
    { id: 1, name: 'Pension Expense' },
    { id: 2, name: 'Tax Expense' },
  ];

  constructor(
    private fb: FormBuilder,
    private reportService: ReportService,
    private utilsService: UtilsService,
  ) {
    this.reportForm = this.fb.group({
      reportName: ['liability-statement-report', Validators.required],
      liabilityType: ['', Validators.required],
      reportFormat: ['pdf', Validators.required],
    });
  }

  ngOnInit(): void {
    //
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
