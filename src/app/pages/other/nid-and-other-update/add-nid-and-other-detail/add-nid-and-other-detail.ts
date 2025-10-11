import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';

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

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddNidAndOtherDetail>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      registrationDate: ['', Validators.required],
      nid: ['', Validators.required],
      pan: ['', Validators.required],
      other: ['', Validators.required],
      status: ['', Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.nameNep = dialogData.nameNep;
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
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
      .getPensionerNidAndOtherDetailsById(this.editId)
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
      .savePensionerNidAndOtherDetails(this.entryForm.value)
      .subscribe({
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
