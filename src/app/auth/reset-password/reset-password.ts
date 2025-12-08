import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UtilsService } from '../../_services/utils.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { UserService } from '../../_services/user.service';

@Component({
  selector: 'app-reset-password',
  imports: [SharedModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  isLoading: boolean = false;
  entryForm: FormGroup;

  messageMediums = [
    { value: 'SMS', id: 1 },
    { value: 'Email', id: 2 },
  ];

  constructor(
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<ResetPassword>,
    private userService: UserService,
    private utilService: UtilsService,
    private fb: FormBuilder,
  ) {
    this.entryForm = this.fb.group({
      userName: ['', Validators.required],
      messageMedium: ['', Validators.required],
      mobileOrEmail: ['', Validators.required],
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }

  openConfirmDialog(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        message: 'के तपाँई पासवर्ड Reset गर्न चाहनु हुन्छ ?',
        isDelete: false,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'Yes') {
        this.resetPassword();
      }
    });
  }

  private resetPassword() {
    if (!this.entryForm.valid) return;

    this.isLoading = true;
    this.userService.resetPassword(this.entryForm.value).subscribe({
      next: (data) => {
        this.utilService.openSnackBar(data.message);
        this.isLoading = false;
        this.closeDialog();
      },
      error: (err) => {
        this.utilService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
