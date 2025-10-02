import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerLevelService } from '../../../../_services/pensioner-level.service';
import { UtilsService } from '../../../../_services/utils.service';
import { PensionerPostService } from '../../../../_services/pensioner-post.service';

@Component({
  selector: 'app-add-pensioner-post',
  imports: [SharedModule],
  templateUrl: './add-pensioner-post.html',
  styleUrl: './add-pensioner-post.css',
})
export class AddPensionerPost {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  pensionerCategoryList: any[] = [];
  pensionerTypeList: any[] = [];
  pensionerLevelList: any[] = [];
  statusList: any;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerPost>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerLevelService: PensionerLevelService,
    private pensionerPostService: PensionerPostService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionerTypeCode: [null, Validators.required],
      pensionerCategoryCode: [null, Validators.required],
      pensionerLevelCode: [null, Validators.required],
      pensionerPostCode: [null, Validators.required],
      postNameNep: [null, Validators.required],
      postNameEng: [null, Validators.required],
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

  onPensionerTypeChange() {
    const ptCode = this.entryForm.get('pensionerTypeCode')?.value;
    if (!ptCode) return;

    this.pensionerCategoryList = [];
    this.pensionerLevelList = [];
    this.entryForm.get('pensionerCategoryCode')?.setValue(null);
    this.entryForm.get('pensionerLevelCode')?.setValue(null);

    this.getPensionerCategoriesByType(ptCode);
    this.getPensionerLevelsByType(ptCode);
  }

  private getPensionerCategoriesByType(ptCode: string) {
    this.isLoading = true;
    this.commonService.getActivePensionerCategoriesByType(ptCode).subscribe({
      next: (data) => {
        this.pensionerCategoryList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getPensionerLevelsByType(ptCode: string) {
    this.isLoading = true;
    this.pensionerLevelService.getActiveSummariesByType(ptCode).subscribe({
      next: (data) => {
        this.pensionerLevelList = data;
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
    this.pensionerPostService.getPensionerPostById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.getPensionerCategoriesByType(data.pensionerTypeCode);
        this.getPensionerLevelsByType(data.pensionerTypeCode);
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
    this.pensionerPostService.addPensionerPost(this.entryForm.value).subscribe({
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
    this.pensionerPostService
      .updatePensionerPost(this.editId, this.entryForm.value)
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
