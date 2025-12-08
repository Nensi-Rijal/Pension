import { Component } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { UtilsService } from '../../../../_services/utils.service';
import { BankToPmoNoticeService } from '../../../../_services/bank-to-pmo-notice.service';

@Component({
  selector: 'app-add-bank-to-pmo-notice',
  imports: [SharedModule],
  templateUrl: './add-bank-to-pmo-notice.html',
  styleUrl: './add-bank-to-pmo-notice.css',
})
export class AddBankToPmoNotice {
  isLoading = false;
  entryForm: FormGroup;
  nameNep: string | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddBankToPmoNotice>,
    private bankToPmoNoticeService: BankToPmoNoticeService,
    private utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      noticeDate: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.entryForm.get('noticeDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {}

  save() {
    this.isLoading = true;
    this.bankToPmoNoticeService.saveBankToPmoNotice(this.entryForm.value).subscribe({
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
