import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { NidDetails } from '../../../pensioner/nid-details/nid-details';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';

@Component({
  selector: 'app-add-nid-and-other-detail',
  imports: [SharedModule],
  templateUrl: './add-nid-and-other-detail.html',
  styleUrl: './add-nid-and-other-detail.css',
})
export class AddNidAndOtherDetail {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  statusList: any;
  subPNo: string | null = null;
  nameNep: string | null = null;
  isNidVerified = false;
  otherTypeList: any[] = [];

  constructor(
    private dialog: MatDialog,
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddNidAndOtherDetail>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      registrationDate: ['', Validators.required],
      otherTypeCode: ['', Validators.required],
      nid: [''],
      pan: [''],
      other: [''],
      status: [1, Validators.required],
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

    this.entryForm.get('nid')?.valueChanges.subscribe((value) => {
      this.isNidVerified = false;
    });
  }

  get otherTypeCode() {
    return this.entryForm.get('otherTypeCode')?.value;
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([this.commonService.getStatusList(), this.commonService.getActivePensionerOtherTypes()]).subscribe({
      next: ([statusData, otherTypeData]) => {
        this.statusList = statusData;
        this.otherTypeList = otherTypeData;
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
    this.pensionerRegistrationService.getPensionerNidAndOtherDetailsById(this.editId).subscribe({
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

  verifyNid() {
    const nid = this.entryForm.get('nid')?.value;
    if (!nid) return;

    const dialogRef = this.dialog.open(NidDetails, {
      ...defaultDialogConfig,
      width: '60vw',
      data: { nid },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.isNidVerified = result;
    });
  }

  save() {
    this.isLoading = true;
    this.pensionerRegistrationService.savePensionerNidAndOtherDetails(this.entryForm.value).subscribe({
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
