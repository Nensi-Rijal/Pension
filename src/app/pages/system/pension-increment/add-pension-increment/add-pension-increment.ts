import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from '../../../../_services/common.service';
import { PensionIncrementService } from '../../../../_services/pension-increment.service';
import { UtilsService } from '../../../../_services/utils.service';
import { forkJoin } from 'rxjs';
import { PensionerLevelService } from '../../../../_services/pensioner-level.service';
import { PensionerPostService } from '../../../../_services/pensioner-post.service';
import { PensionerSchemeService } from '../../../../_services/pensioner-scheme.service';

@Component({
  selector: 'app-add-pension-increment',
  imports: [SharedModule],
  templateUrl: './add-pension-increment.html',
  styleUrl: './add-pension-increment.css',
})
export class AddPensionIncrement {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  typesList: any[] = [];
  categoryList: any[] = [];
  levelList: any[] = [];
  postList: any[] = [];
  schemeList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionIncrement>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerLevelService: PensionerLevelService,
    private pensionerPostService: PensionerPostService,
    private pensionerSchemeService: PensionerSchemeService,
    private pensionIncrementService: PensionIncrementService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      oldId: ['', Validators.required],
      incrementCode: ['', Validators.required],
      typeCode: ['', Validators.required],
      categoryCode: ['', Validators.required],
      levelCode: ['', Validators.required],
      postCode: ['', Validators.required],
      schemeCode: ['', Validators.required],
      incrementDate: ['', Validators.required],
      incrementAmount: ['', Validators.required],
      status: [1, Validators.required],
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
    forkJoin([this.commonService.getActivePensionerTypes()]).subscribe({
      next: ([typeData]) => {
        this.typesList = typeData;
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
    this.pensionIncrementService.getById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.getPensionerCategoriesSchemesAndLevelsByType(data.typeCode);
        this.getPensionerPostByCategoryAndLevel(data.categoryCode, data.levelCode);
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
    this.pensionIncrementService.addIncrement(this.entryForm.value).subscribe({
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
    this.pensionIncrementService.updateIncrement(this.editId, this.entryForm.value).subscribe({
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

  onTypeChange() {
    const typeCode = this.entryForm.get('typeCode')?.value;
    if (!typeCode) return;

    this.categoryList = [];
    this.levelList = [];
    this.postList = [];
    this.schemeList = [];
    this.entryForm.get('categoryCode')?.setValue('');
    this.entryForm.get('levelCode')?.setValue('');
    this.entryForm.get('postCode')?.setValue('');
    this.entryForm.get('schemeCode')?.setValue('');

    this.getPensionerCategoriesSchemesAndLevelsByType(typeCode);
  }

  private getPensionerCategoriesSchemesAndLevelsByType(type: string) {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActivePensionerCategoriesByType(type),
      this.pensionerLevelService.getActiveSummariesByType(type),
      this.pensionerSchemeService.getActiveSummaries(),
    ]).subscribe({
      next: ([categoryData, levelData, schemeData]) => {
        this.categoryList = categoryData;
        this.levelList = levelData;
        this.schemeList = schemeData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  loadPensionerPost() {
    const category = this.entryForm.get('categoryCode')?.value;
    const level = this.entryForm.get('levelCode')?.value;
    if (!category || !level) return;

    this.postList = [];
    this.entryForm.get('postCode')?.setValue('');
    this.getPensionerPostByCategoryAndLevel(category, level);
  }

  private getPensionerPostByCategoryAndLevel(category: string, level: string) {
    this.isLoading = true;
    this.pensionerPostService.getActiveSummariesByCategoryAndLevel(category, level).subscribe({
      next: (data) => {
        this.postList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
