import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {

  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { OfficeService } from '../../services/offices.service';
import { DistrictList, OfficeTypes } from '../../services/interfaces';
import { NgSelectModule } from '@ng-select/ng-select';
import { CommonService } from '../../services/common.service';

@Component({
  selector: 'app-offices',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgSelectModule],
  templateUrl: './offices.component.html',
  styleUrl: './offices.component.css'
})
export class OfficesComponent implements OnInit {
  loading: boolean = false;
  officeForm!: FormGroup;
  isSaving = false;
  isProcessing = false;
  availableDistricts: DistrictList[] = [];
  officesTypes: OfficeTypes[] = [];
  officeData: any[] = [];
  editId!: number;
  buttonLabel: string = 'Save';
  title: string = 'Add New Office';
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private officeService: OfficeService,
    private commonService: CommonService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    console.log(this.editId);
    this.getOfficeTypes();
    this.getDistrictList();
    this.getallOfficeDetails();
  }

  private initializeForm(): void {
    this.officeForm = this.fb.group({
      officeTypeId: ['', Validators.required],
      officeNameNep: ['', Validators.required],
      officeNameEng: ['', Validators.required],
      officeCode: ['', Validators.required],
      districtCode: ['', Validators.required],
      status: [0, Validators.required],
      remarks: ['']
    });
  }


  isFieldInvalid(fieldName: string): boolean {
    const control = this.officeForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.officeForm.invalid) return;
    this.isSaving = true;
    this.isProcessing = true;
    if (!this.editId) {
      this.officeService.createOffice(this.officeForm.value).subscribe({
        next: () => {
          this.buttonLabel = 'Save';
          this.title = 'Add New Office'
          this.isSaving = false;
          this.isProcessing = false;
          this.getallOfficeDetails();
          this.officeForm.reset();
        },
        error: (err) => {
          this.isSaving = false;
          this.isProcessing = false;
          alert('Office Creation failed: ' + (err.error?.message || err.message));
        }
      });
    }
    if (this.editId) {
      this.officeService.updateOffice(this.editId, this.officeForm.value).subscribe({
        next: () => {
          this.title = 'Add New Office'
          this.buttonLabel = 'Save'
          this.isSaving = false;
          this.isProcessing = false;
          this.getallOfficeDetails();
          this.officeForm.reset();
        },
        error: (err) => {
          this.isSaving = false;
          this.isProcessing = false;
          alert('Office edit failed: ' + (err.error?.message || err.message));
        }
      });
    }

  }


  onCancel(): void { this.router.navigate(['/dashboard']); }


  getOfficeTypes() {
    this.officeService.getOfficeTypes().subscribe((res) => {
      this.officesTypes = res;
    })
  }

  getDistrictList() {
    this.commonService.getDistrictList().subscribe((res) => {
      this.availableDistricts = res;
    })
  }

  onStatusChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.officeForm.get('status')?.setValue(checked ? 1 : 0);
  }

  getallOfficeDetails() {
    this.loading = true;
    this.officeService.getallOfficeData().subscribe({
      next: (res) => {
        this.officeData = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
      }
    });
  }

  oneditFormFill(formData: any) {
    this.buttonLabel = 'Update';
    this.title = 'Edit Office'
    console.log(formData);
    this.editId = formData.id;
    console.log(this.editId);
    if (formData.id) {
      this.officeForm.get('officeCode')?.setValue(formData.office_code);
      this.officeForm.get('officeCode')?.disable();
      this.officeForm.get('officeNameNep')?.setValue(formData.office_name_nep);
      this.officeForm.get('officeNameEng')?.setValue(formData.office_name_eng);
      if (formData.status === "सक्रिय") {
        this.officeForm.get('status')?.setValue(1);
      }
      this.officeForm.get('remarks')?.setValue(formData.remarks);
    }
  }

}