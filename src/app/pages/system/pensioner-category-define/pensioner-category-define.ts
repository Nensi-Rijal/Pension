import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PensionerMasterDataService, PensionerType } from '../../../services/pensioner-master-data.service';
import { PensionerCategoryService, PensionerCategory } from '../../../services/pensioner-category.service';

@Component({
  selector: 'app-pensioner-category-define',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-category-define.html'
})
export class PensionerCategoryDefine implements OnInit {
  categoryForm!: FormGroup;
  currentDate: Date = new Date();

  pensionerTypeOptions: PensionerType[] = [];
  categories: PensionerCategory[] = [];
  isProcessing = false;
  isEditing = false;
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private masterData: PensionerMasterDataService,
    private categoryService: PensionerCategoryService
  ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      typeCode: ['', Validators.required],
      categoryNep: ['', Validators.required],
      categoryEng: ['', Validators.required],
      isActive: [true]
    });
    this.loadTypes();
    this.loadCategories();
  }

  loadTypes(): void {
    this.masterData.getTypes().subscribe(types => {
      this.pensionerTypeOptions = types;
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(categories => {
      this.categories = categories;
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.categoryForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onNew(): void {
    this.categoryForm.reset({ typeCode: '', categoryNep: '', categoryEng: '', isActive: true });
    this.isEditing = false;
    this.editingId = null;
  }

  onSave(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    this.isProcessing = true;
    this.categoryService.addCategory(this.categoryForm.value).subscribe({
      next: () => {
        this.loadCategories();
        this.onNew();
        this.isProcessing = false;
      },
      error: () => { this.isProcessing = false; }
    });
  }

  onUpdate(): void {
    if (this.categoryForm.invalid || !this.editingId) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    this.isProcessing = true;
    this.categoryService.updateCategory(this.editingId, this.categoryForm.value).subscribe({
      next: () => {
        this.loadCategories();
        this.onNew();
        this.isProcessing = false;
      },
      error: () => { this.isProcessing = false; }
    });
  }

  onEdit(cat: PensionerCategory): void {
    this.isEditing = true;
    this.editingId = cat.id;
    this.categoryForm.patchValue(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onDelete(cat: PensionerCategory): void {
    if (confirm('Delete this category?')) {
      this.categoryService.deleteCategory(cat.id).subscribe(() => {
        this.loadCategories();
        if (this.editingId === cat.id) this.onNew();
      });
    }
  }

  onPrint(): void {
    window.print();
  }
}