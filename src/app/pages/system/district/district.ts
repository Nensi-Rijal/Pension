import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DistrictService, District as DistrictModel, DistrictRequest } from '../../../services/district.service';

@Component({
  selector: 'app-district-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './district.html',
})
export class District implements OnInit {
  districtForm!: FormGroup;
  isSubmitting = false;
  showManagementForm = false;
  editingDistrictId: number | null = null;
  districts: DistrictModel[] = [];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  searchTerm = '';

  Math = Math;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private districtService: DistrictService
  ) {}

  ngOnInit(): void {
    this.initializeDistrictForm();
    this.loadDistricts();
  }

  private initializeDistrictForm(): void {
    this.districtForm = this.fb.group({
      districtName: ['', [Validators.required, Validators.maxLength(100)]],
      districtCode: ['', [Validators.maxLength(20)]],
      districtNameEn: ['', [Validators.maxLength(100)]],
      province: ['', [Validators.maxLength(50)]],
      description: [''],
      displayOrder: [0, [Validators.min(0)]],
      isActive: [true, Validators.required]
    });
  }

  // loadDistricts(): void {
  //   this.districtService.getDistrictsWithPagination(this.currentPage, this.pageSize, this.searchTerm)
  //     .subscribe({
  //       next: (response) => {
  //         if (response.success) {
  //           this.districts = response.data.content;
  //           this.totalElements = response.data.totalElements;
  //           this.totalPages = response.data.totalPages;
  //         }
  //       },
  //       error: (error) => {
  //         console.error('Error loading districts:', error);
  //         alert('Failed to load districts. Please try again later.');
  //       }
  //     });
  // }
  loadDistricts(): void {
  this.districtService.getDistrictsWithPagination(this.currentPage, this.pageSize, this.searchTerm)
    .subscribe({
      next: (response) => {
        if (response.success) {
          // Map backend fields to frontend expectations
          this.districts = response.data.content.map((district: any) => ({
            ...district,
            districtName: district.name,         // Map backend 'name' to frontend 'districtName'
            districtCode: district.code,         // Map backend 'code' to frontend 'districtCode'
            // If backend has districtNameEn, use it; else fallback to name
            districtNameEn: district.districtNameEn || district.name,
            // other fields remain as is
          }));
          this.totalElements = response.data.totalElements;
          this.totalPages = response.data.totalPages;
        }
      },
      error: (error) => {
        console.error('Error loading districts:', error);
      }
    });
}

  isDistrictFieldInvalid(field: string): boolean {
    const control = this.districtForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  getDistrictFieldError(fieldName: string): string {
    const field = this.districtForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required.`;
      if (field.errors['maxlength']) return `${fieldName} is too long.`;
      if (field.errors['min']) return `Value must be at least ${field.errors['min'].min}.`;
    }
    return '';
  }

  showAddDistrictForm(): void {
    this.showManagementForm = true;
    this.editingDistrictId = null;
    this.districtForm.reset({ displayOrder: 0, isActive: true });
  }

  editDistrict(district: DistrictModel): void {
    this.showManagementForm = true;
    this.editingDistrictId = district.id!;
    this.districtForm.patchValue({
      districtName: district.districtName,
      districtCode: district.districtCode,
      districtNameEn: district.districtNameEn,
      province: district.province,
      description: district.description,
      displayOrder: district.displayOrder,
      isActive: district.isActive
    });
  }

  cancelDistrictForm(): void {
    this.showManagementForm = false;
    this.editingDistrictId = null;
    this.districtForm.reset();
  }

  onDistrictSubmit(): void {
  if (this.districtForm.invalid) {
    Object.values(this.districtForm.controls).forEach(control => control.markAsTouched());
    return;
  }

  this.isSubmitting = true;
  const formValue = this.districtForm.value;

  // Use the correct property names for DistrictRequest
  const formData: DistrictRequest = {
  name: formValue.districtName,
  code: formValue.districtCode,
  districtNameEn: formValue.districtNameEn,
  province: formValue.province,
  description: formValue.description,
  displayOrder: formValue.displayOrder
};

  const request = this.isEditing
    ? this.districtService.updateDistrict(this.editingDistrictId!, formData)
    : this.districtService.createDistrict(formData);

  request.subscribe({
    next: (response) => {
      if (response.success) {
        this.loadDistricts();
        this.cancelDistrictForm();
        alert(response.message || 'District saved successfully!');
      }
      this.isSubmitting = false;
    },
    error: (error) => {
      console.error('Error saving district:', error);
      alert(error.error?.message || 'An unexpected error occurred.');
      this.isSubmitting = false;
    }
  });
}

  deleteDistrict(district: DistrictModel): void {
    if (confirm(`Are you sure you want to delete "${district.districtName}"? This action cannot be undone.`)) {
      this.districtService.deleteDistrict(district.id!).subscribe({
        next: (response) => {
          if (response.success) {
            this.loadDistricts();
            alert(response.message || 'District deleted successfully!');
          }
        },
        error: (error) => {
          console.error('Error deleting district:', error);
          alert(error.error?.message || 'An unexpected error occurred.');
        }
      });
    }
  }

  onSearchDistricts(): void {
    this.currentPage = 0;
    this.loadDistricts();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadDistricts();
  }

  get isEditing(): boolean {
    return this.editingDistrictId !== null;
  }
}