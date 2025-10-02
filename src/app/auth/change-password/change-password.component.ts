import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UtilsService } from '../../_services/utils.service';
import { SharedModule } from '../../shared/shared-module';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { UserService } from '../../_services/user.service';

@Component({
  selector: 'app-change-password',
  imports: [SharedModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent {
  isLoading: boolean = false;
  entryForm: FormGroup;
  constructor(
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<ChangePasswordComponent>,
    private utilService: UtilsService,
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.entryForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', Validators.required],
    });
  }
  public get oldPassword(): string {
    return this.entryForm.get('oldPassword')?.value;
  }

  public get newPassword(): string {
    return this.entryForm.get('newPassword')?.value;
  }

  public get confirmPassword(): string {
    return this.entryForm.get('confirmNewPassword')?.value;
  }

  closeDialog() {
    this.dialogRef.close();
  }

  openConfirmDialog(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        message: 'के तपाँई पासवर्ड परिवर्तन गर्न चाहनु हुन्छ ?',
        isDelete: false,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'Yes') {
        this.updatePassword();
      }
    });
  }

  private updatePassword() {
    if (!this.entryForm.valid) return;

    this.isLoading = true;
    this.userService.updatePassword(this.entryForm.value).subscribe({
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
