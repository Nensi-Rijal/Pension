import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UtilsService } from '../../../../_services/utils.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';

@Component({
  selector: 'app-add-pensioner-block-release',
  imports: [SharedModule],
  templateUrl: './add-pensioner-block-release.html',
  styleUrl: './add-pensioner-block-release.css',
})
export class AddPensionerBlockRelease {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  subPNo: any;
  pensionerInfo: any;

  types = [
    { id: 1, name: 'रोक्का' },
    { id: 2, name: 'तामेली' },
    { id: 3, name: 'फुकुवा' },
  ];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerBlockRelease>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      type: ['', Validators.required],
      organization: ['', Validators.required],
      remarks: ['', Validators.required],
      dateNep: ['', Validators.required],
      stage: [''],
    });

    this.editId = dialogData.editId;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.entryForm.get('pensionSubPNo')?.setValue(this.subPNo);
    this.entryForm.get('dateNep')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.getPensionerInfoBySubPNo();
    if (this.isEdit) {
      this.getById();
    }
  }

  private getPensionerInfoBySubPNo() {
    if (!this.subPNo) return;

    this.isLoading = true;
    this.pensionerRegistrationService.getPensionerInfoBySubPNo(this.subPNo).subscribe({
      next: (data) => {
        this.pensionerInfo = data[0];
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
    this.pensionerRegistrationService.getPensionerBlockReleaseById(this.editId).subscribe({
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
    this.pensionerRegistrationService.savePensionerBlockRelease(this.entryForm.value).subscribe({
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
