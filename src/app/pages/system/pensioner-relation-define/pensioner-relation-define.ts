import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

interface PensionerRelation {
  id: string;
  name: string;
  nameNepali: string;
  description: string;
  isActive: boolean;
}

@Component({
  selector: 'app-pensioner-relation-define',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './pensioner-relation-define.html'
})
export class PensionerRelationDefine {
  
  /* ---------------------------------- Form --------------------------------- */
  relationForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSubmitting = false;
  isEditing = false;
  
  /* ---------------------------- Pensioner Relations ---------------------------- */
  pensionerRelations: PensionerRelation[] = [
    {
      id: 'REL001',
      name: 'Spouse',
      nameNepali: 'पति/पत्नी',
      description: 'Legal husband or wife',
      isActive: true
    },
    {
      id: 'REL002',
      name: 'Child',
      nameNepali: 'सन्तान',
      description: 'Biological or legally adopted child',
      isActive: true
    },
    {
      id: 'REL003',
      name: 'Parent',
      nameNepali: 'अभिभावक',
      description: 'Father or mother of pensioner',
      isActive: true
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  initializeForm(): void {
    this.relationForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required]],
      nameNepali: ['', [Validators.required]],
      description: [''],
      isActive: [true]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.relationForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Form Submission --------------------------- */
  
  onSubmit(): void {
    if (this.relationForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      const formData = this.relationForm.value;
      
      if (this.isEditing) {
        // Update existing relation
        const index = this.pensionerRelations.findIndex(r => r.id === formData.id);
        if (index !== -1) {
          this.pensionerRelations[index] = formData;
        }
      } else {
        // Add new relation
        const newId = 'REL' + (this.pensionerRelations.length + 1).toString().padStart(3, '0');
        this.pensionerRelations.push({
          ...formData,
          id: newId
        });
      }

      this.isSubmitting = false;
      this.resetForm();
    }, 1500);
  }

  /* ----------------------------- Edit Relation ------------------------------- */
  
  onEdit(relation: PensionerRelation): void {
    this.isEditing = true;
    this.relationForm.patchValue(relation);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.relationForm.reset({
      isActive: true
    });
    this.isEditing = false;
    this.isSubmitting = false;
  }

  /* ------------------------------ Cancel ---------------------------------- */
  
  onCancel(): void {
    this.router.navigate(['/system-admin']);
  }

  /* --------------------------- Toggle Status ----------------------------- */
  
  toggleStatus(relation: PensionerRelation): void {
    // TODO: Replace with actual backend service call
    relation.isActive = !relation.isActive;
  }
}