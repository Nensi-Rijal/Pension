import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import { ReportService } from '../../../../_services/report.service';
import { UtilsService } from '../../../../_services/utils.service';

@Component({
  selector: 'app-letter-print-dialog',
  imports: [SharedModule],
  templateUrl: './letter-print-dialog.html',
  styleUrl: './letter-print-dialog.css',
})
export class LetterPrintDialog {
  isLoading = false;
  reportForm: FormGroup;

  letterTypes = [
    { id: 'anusuchi-1', name: 'Anusuchi 1' },
    { id: 'anusuchi-4', name: 'Anusuchi 4' },
  ];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<LetterPrintDialog>,
    @Inject(DIALOG_DATA) public dialogData: any,
    private reportService: ReportService,
    private utilsService: UtilsService,
  ) {
    this.reportForm = this.fb.group({
      recordId: [null, Validators.required],
      reportName: [null, Validators.required],
      reportFormat: ['pdf', Validators.required],
    });

    this.reportForm.get('recordId')?.setValue(dialogData.id);
  }

  loadReport() {
    this.isLoading = true;
    this.reportService.getReport(this.reportForm.value).subscribe({
      next: (data) => {
        this.utilsService.processReportContent(data, 'pdf');
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
