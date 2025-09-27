import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { SharedModule } from '../shared-module';

@Component({
  selector: 'app-confirm-dialog',
  imports: [SharedModule, MatDialogModule, MatDividerModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmDialogComponent {
  message = '';

  constructor(public dialogRef: MatDialogRef<ConfirmDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.message = data.message;
  }

  confirmSave() {
    this.dialogRef.close('Yes');
  }

  cancelSave() {
    this.dialogRef.close('No');
  }
}
