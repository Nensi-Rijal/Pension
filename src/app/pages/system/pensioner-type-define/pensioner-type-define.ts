import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

interface PensionerType {
  id: string;
  typeName: string;
  typeNameNepali: string;
  remarks?: string;
  isActive: boolean;
}

@Component({
  selector: 'app-pensioner-type-define',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-type-define.html'
})
export class PensionerTypeDefine {
  typeForm: FormGroup;
  isEditing = false;
  isSubmitting = false;
  editingTypeId: string | null = null;

  types: PensionerType[] = [
    {
      id: 'PT001',
      typeName: 'Government',
      typeNameNepali: 'सरकारी',
      remarks: 'Pensioners from government service.',
      isActive: true,
    },
    {
      id: 'PT002',
      typeName: 'Private',
      typeNameNepali: 'निजी',
      remarks: 'Pensioners from private organizations.',
      isActive: true,
    },
    {
      id: 'PT003',
      typeName: 'Military',
      typeNameNepali: 'सैनिक',
      remarks: 'Pensioners from military service.',
      isActive: false,
    }
  ];

  constructor(private fb: FormBuilder) {
    this.typeForm = this.fb.group({
      typeName: ['', Validators.required],
      typeNameNepali: ['', Validators.required],
      remarks: [''],
      isActive: [true],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.typeForm.get(field);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  onSubmit() {
    if (this.typeForm.invalid) return;

    this.isSubmitting = true;
    setTimeout(() => {
      const value = this.typeForm.value;
      if (this.isEditing && this.editingTypeId) {
        const index = this.types.findIndex(t => t.id === this.editingTypeId);
        if (index !== -1) {
          this.types[index] = { id: this.editingTypeId, ...value };
        }
      } else {
        const newId = 'PT' + (this.types.length + 1).toString().padStart(3, '0');
        this.types.unshift({ id: newId, ...value });
      }
      this.resetForm();
      this.isSubmitting = false;
    }, 700);
  }

  onEdit(type: PensionerType) {
    this.isEditing = true;
    this.editingTypeId = type.id;
    this.typeForm.patchValue(type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleStatus(type: PensionerType) {
    type.isActive = !type.isActive;
  }

  resetForm() {
    this.typeForm.reset({ typeName: '', typeNameNepali: '', remarks: '', isActive: true });
    this.isEditing = false;
    this.editingTypeId = null;
    this.isSubmitting = false;
  }

  onCancel() {
    // Implement navigation or other cancel logic as needed.
  }
}