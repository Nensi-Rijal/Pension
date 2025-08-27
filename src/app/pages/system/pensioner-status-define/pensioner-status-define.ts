import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

interface PensionerStatus {
  id: string;
  statusName: string;
  statusNameNepali: string;
  remarks?: string;
  isActive: boolean;
}

@Component({
  selector: 'app-pensioner-status-define',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-status-define.html'
})
export class PensionerStatusDefine {
  statusForm: FormGroup;
  isEditing = false;
  isSubmitting = false;
  editingStatusId: string | null = null;

  statuses: PensionerStatus[] = [
    {
      id: 'PS001',
      statusName: 'Active',
      statusNameNepali: 'सक्रिय',
      remarks: 'Currently receiving pension',
      isActive: true,
    },
    {
      id: 'PS002',
      statusName: 'Inactive',
      statusNameNepali: 'निस्क्रिय',
      remarks: 'No longer receiving pension',
      isActive: true,
    }
  ];

  constructor(private fb: FormBuilder) {
    this.statusForm = this.fb.group({
      statusName: ['', Validators.required],
      statusNameNepali: ['', Validators.required],
      remarks: [''],
      isActive: [true],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.statusForm.get(field);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  onSubmit() {
    if (this.statusForm.invalid) return;

    this.isSubmitting = true;
    setTimeout(() => {
      const value = this.statusForm.value;
      if (this.isEditing && this.editingStatusId) {
        const index = this.statuses.findIndex(s => s.id === this.editingStatusId);
        if (index !== -1) {
          this.statuses[index] = { id: this.editingStatusId, ...value };
        }
      } else {
        const newId = 'PS' + (this.statuses.length + 1).toString().padStart(3, '0');
        this.statuses.unshift({ id: newId, ...value });
      }
      this.resetForm();
      this.isSubmitting = false;
    }, 700);
  }

  onEdit(status: PensionerStatus) {
    this.isEditing = true;
    this.editingStatusId = status.id;
    this.statusForm.patchValue(status);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleStatus(status: PensionerStatus) {
    status.isActive = !status.isActive;
  }

  resetForm() {
    this.statusForm.reset({ statusName: '', statusNameNepali: '', remarks: '', isActive: true });
    this.isEditing = false;
    this.editingStatusId = null;
    this.isSubmitting = false;
  }

  onCancel() {
    // Implement navigation or other cancel logic as needed.
  }
}
