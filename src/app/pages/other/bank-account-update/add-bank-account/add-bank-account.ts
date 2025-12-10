import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonService } from '../../../../_services/common.service';
import { UtilsService } from '../../../../_services/utils.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-add-bank-account',
  imports: [SharedModule],
  templateUrl: './add-bank-account.html',
  styleUrl: './add-bank-account.css',
})
export class AddBankAccount {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  statusList: any;
  subPNo: string | null = null;
  nameNep: string | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddBankAccount>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      registrationDate: ['', Validators.required],
      accountNo: ['', Validators.required],
      status: ['', Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.nameNep = dialogData.nameNep;
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
    this.entryForm.get('registrationDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.loadInitialData();
    if (this.isEdit) {
      this.getById();
    }
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([this.commonService.getStatusList()]).subscribe({
      next: ([statusData]) => {
        this.statusList = statusData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getById() {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerBankById(this.editId).subscribe({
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

  save() {
    this.isLoading = true;
    this.pensionerRegistrationService.savePensionerBankAccount(this.entryForm.value).subscribe({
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
