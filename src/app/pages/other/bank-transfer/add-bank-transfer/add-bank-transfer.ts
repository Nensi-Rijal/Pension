import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { CommonService } from '../../../../_services/common.service';
import { UtilsService } from '../../../../_services/utils.service';
import { forkJoin } from 'rxjs';
import { OfficeService } from '../../../../_services/offices.service';
import { SharedModule } from '../../../../shared/shared-module';

@Component({
  selector: 'app-add-bank-transfer',
  imports: [SharedModule],
  templateUrl: './add-bank-transfer.html',
  styleUrl: './add-bank-transfer.css',
})
export class AddBankTransfer {
  isLoading = false;
  entryForm: FormGroup;
  titleText: string = '';
  subPNo: string | null = null;
  nameNep: string | null = null;

  oldMainBankName = '';
  oldBankBranchName = '';

  mainBankList: any[] = [];
  bankBranchList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddBankTransfer>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    private officeService: OfficeService,
    private utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      transferDate: ['', Validators.required],
      oldMainBankCode: [''],
      oldPensionBankCode: [''],
      newMainBankCode: ['', Validators.required],
      newPensionBankCode: ['', Validators.required],
    });

    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.nameNep = dialogData.nameNep;
    this.oldMainBankName = dialogData.mainBank;
    this.oldBankBranchName = dialogData.bankBranch;
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
    this.entryForm.get('transferDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.loadInitialData();
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([this.officeService.getMainBanks()]).subscribe({
      next: ([bankData]) => {
        this.mainBankList = bankData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onMainBankChange() {
    const bank = this.entryForm.get('newMainBankCode')?.value;
    if (!bank) return;

    this.bankBranchList = [];
    this.entryForm.get('newPensionBankCode')?.setValue('');
    this.getBankBranchesByMainBank(bank);
  }

  private getBankBranchesByMainBank(bank: number) {
    this.isLoading = true;
    this.officeService.getActiveOfficeSummariesByType(bank).subscribe({
      next: (data) => {
        this.bankBranchList = data;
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
    this.pensionerRegistrationService.saveBankTransferLog(this.entryForm.value).subscribe({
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
