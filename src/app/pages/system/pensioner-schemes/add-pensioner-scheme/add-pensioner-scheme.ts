import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { PensionerSchemeService } from '../../../../_services/pensioner-scheme.service';
import { UtilsService } from '../../../../_services/utils.service';
import { CommonService } from '../../../../_services/common.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-add-pensioner-scheme',
  imports: [SharedModule],
  templateUrl: './add-pensioner-scheme.html',
  styleUrl: './add-pensioner-scheme.css',
})
export class AddPensionerScheme {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  pensionerTypeList: any[] = [];
  statusList: any;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerScheme>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerSchemeService: PensionerSchemeService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      typeCode: [null, Validators.required],
      schemeCode: [null, Validators.required],
      schemeNameNep: ['', Validators.required],
      schemeNameEng: ['', Validators.required],
      show_type:['0', Validators.required],
      status: [null, Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
  }

  ngOnInit(): void {
    this.loadInitialData();
    if (this.isEdit) {
      this.getById();
    }
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerTypes(),
      this.commonService.getStatusList(),
    ]).subscribe({
      next: ([typeData, statusData]) => {
        this.pensionerTypeList = typeData;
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
    this.pensionerSchemeService.getPensionerSchemeById(this.editId).subscribe({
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
    if (this.isEdit) {
      this.update();
    } else {
      this.add();
    }
  }

  private add() {
    this.isLoading = true;
    this.pensionerSchemeService
      .addPensionerScheme(this.entryForm.value)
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

  update() {
    this.isLoading = true;
    this.pensionerSchemeService
      .updatePensionerScheme(this.editId, this.entryForm.value)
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
