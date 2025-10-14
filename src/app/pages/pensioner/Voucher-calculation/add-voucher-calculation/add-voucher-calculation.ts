import { HttpClient } from '@angular/common/http';
import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { VoucherService } from '../../../../_services/voucher.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { AddBankAccount } from '../../../other/bank-account-update/add-bank-account/add-bank-account';
import { SharedModule } from '../../../../shared/shared-module';

@Component({
  selector: 'app-add-voucher-calculation',
 imports: [SharedModule],
  templateUrl: './add-voucher-calculation.html',
  styleUrl: './add-voucher-calculation.css'
})
export class AddVoucherCalculation {
 voucherForm!: FormGroup;
  schemes: any[] = [];
  types: any[] = [];
  posts: any[] = [];
  levels: any[] = [];
  ageBrackets: any[] = [];
  taxRates: any[] = [];

  // UI State
  isCalculating = false;
  isProcessing = false;

  pensionerNotFound = false;
  calculationResult: any = null;
  isContinuing = false; // For the 'Continue' button state
  transactionData: any[] = []; // For the transaction history table
  calculatedAmounts = {
    // For readonly final amount fields
    calculationAmount: 0,
    totalAdjustmentAmt: 0,
    totalPaymentAmt: 0,
    statementAmount: 0,
  };

  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  statusList: any;
  subPNo: string | null = null;
  nameNep: string | null = null;
  pensionerInfo=true;

  constructor(
    private fb: FormBuilder,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      registrationDate: ['', Validators.required],
      accountNo: ['', Validators.required],
      status: ['', Validators.required],
    });

   
   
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
    this.pensionerRegistrationService
      .getPensionerBankById(this.editId)
      .subscribe({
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
    this.pensionerRegistrationService
      .savePensionerBankAccount(this.entryForm.value)
      .subscribe({
        next: (data) => {
          this.utilsService.openSnackBar(data.message);
          this.isLoading = false;
          
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }



  toggleContinue(): void {
    this.isContinuing = !this.isContinuing;
    if (this.isContinuing) {
      this.voucherForm.get('endDate')?.setValue('');
    }
  }

  onReset(): void {
 
    this.pensionerInfo = true;
    this.pensionerNotFound = false;
    this.calculationResult = null;
    this.transactionData = [];
    this.isContinuing = false;
    this.isCalculating = false;
    this.isProcessing = false;
  }

  // --- Download Voucher Statement as PDF ---
  onDownloadStatement(): void {
    if (!this.calculationResult?.voucherId) return;
    
  }

}
