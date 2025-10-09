import { Component, Inject, OnInit } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PensionerDocumentService } from '../../../../_services/pensioner-document.service';
import { UtilsService } from '../../../../_services/utils.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from '../../../../_services/common.service';

@Component({
  selector: 'app-add-pensioner-document',
  imports: [SharedModule],
  templateUrl: './add-pensioner-document.html',
  styleUrl: './add-pensioner-document.css',
})
export class AddPensionerDocument implements OnInit {
  isLoading = false;
  selectedFile: File | null = null;
  entryForm: FormGroup;
  subPNo: string | undefined = undefined;
  documentTypes: any[] = [];
  titleText: string = '';

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerDocument>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private pensionerDocumentService: PensionerDocumentService,
    private commonService: CommonService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      pensionSubPNo: ['', Validators.required],
      documentTypeId: ['', Validators.required],
      documentNo: [''],
      description: [''],
    });

    this.subPNo = dialogData.subPNo;
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
    this.titleText=dialogData.titleText;
  }

  ngOnInit(): void {
    this.getActiveDocumentTypes();
  }

  private getActiveDocumentTypes() {
    this.isLoading = true;
    this.commonService.getActiveDocumentTypes().subscribe({
      next: (data) => {
        this.documentTypes = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    } else {
      this.selectedFile = null;
    }
  }

  save() {
    this.add();
  }

  private add() {
    if (!this.subPNo || !this.selectedFile) return;

    this.isLoading = true;
    this.pensionerDocumentService
      .addPensionerDocument(this.selectedFile, this.entryForm.value)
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
    this.dialogRef.close();
  }
}
