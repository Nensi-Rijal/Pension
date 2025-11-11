import { Component, Inject } from '@angular/core';
import { SharedModule } from '../shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ForwardService } from '../../_services/forward.service';
import { UtilsService } from '../../_services/utils.service';

@Component({
  selector: 'app-approve-dialog',
  imports: [SharedModule],
  templateUrl: './approve-dialog.html',
  styleUrl: './approve-dialog.css',
})
export class ApproveDialog {
  isLoading = false;
  entryForm: FormGroup;
  messageText = 'के तपाई विवरण स्वीकृत गर्न चाहनुहुन्छ ?';

  constructor(
    private dialogRef: MatDialogRef<ApproveDialog>,
    private fb: FormBuilder,
    private forwardService: ForwardService,
    private utilsService: UtilsService,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
  ) {
    this.entryForm = this.fb.group({
      forwardId: ['', Validators.required],
      actionDate: ['', Validators.required],
    });

    this.entryForm.get('forwardId')?.setValue(dialogData.forwardId);
    this.entryForm.get('actionDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  approve() {
    this.isLoading = true;
    this.forwardService.approve(this.entryForm.value).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.dialogRef.close('Save');
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
