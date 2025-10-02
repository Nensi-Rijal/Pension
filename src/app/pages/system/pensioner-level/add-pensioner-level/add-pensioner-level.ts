import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonService } from '../../../../_services/common.service';
import { PensionerLevelService } from '../../../../_services/pensioner-level.service';
import { UtilsService } from '../../../../_services/utils.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-add-pensioner-level',
  imports: [SharedModule],
  templateUrl: './add-pensioner-level.html',
  styleUrl: './add-pensioner-level.css',
})
export class AddPensionerLevel {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  pensionerTypeList: any[] = [];
  statusList: any;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerLevel>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerLevelService: PensionerLevelService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionerTypeCode: [null, Validators.required],
      pensionerLevelCode: [null, Validators.required],
      levelNameNep: ['', Validators.required],
      levelNameEng: ['', Validators.required],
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
    this.pensionerLevelService.getPensionerLevelById(this.editId).subscribe({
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
    this.pensionerLevelService
      .addPensionerLevel(this.entryForm.value)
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
    this.pensionerLevelService
      .updatePensionerLevel(this.editId, this.entryForm.value)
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
