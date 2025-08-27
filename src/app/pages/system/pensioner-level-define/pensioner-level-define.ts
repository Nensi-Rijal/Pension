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

interface PensionerPost {
  id: string;
  name: string;
  nameNepali: string;
  pensionerType: string;
  level: string;
  isActive: boolean;
}

@Component({
  selector: 'app-pensioner-post-define',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './pensioner-level-define.html'
})
export class PensionerLevelDefine {
  
  /* ---------------------------------- Form --------------------------------- */
  postForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSubmitting = false;
  isEditing = false;
  
  /* ---------------------------- Pensioner Posts ---------------------------- */
  pensionerPosts: PensionerPost[] = [
    {
      id: 'POST001',
      name: 'Section Officer',
      nameNepali: 'सेक्सन अफिसर',
      pensionerType: 'निजामती',
      level: '7',
      isActive: true
    },
    {
      id: 'POST002',
      name: 'Assistant',
      nameNepali: 'असिस्टेन्ट',
      pensionerType: 'निजामती',
      level: '5',
      isActive: true
    },
    {
      id: 'POST003',
      name: 'Headmaster',
      nameNepali: 'प्रधानाध्यापक',
      pensionerType: 'शिक्षक',
      level: '8',
      isActive: true
    }
  ];

  readonly PENSIONER_TYPES = [
    { id: 'type1', name: 'निजामती', nameNepali: 'निजामती' },
    { id: 'type2', name: 'प्रहरी र अनुसन्धान', nameNepali: 'प्रहरी र अनुसन्धान' },
    { id: 'type3', name: 'शिक्षक', nameNepali: 'शिक्षक' },
    { id: 'type4', name: 'नेपाली सेना', nameNepali: 'नेपाली सेना' },
    { id: 'type5', name: 'अन्य', nameNepali: 'अन्य' }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  initializeForm(): void {
    this.postForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required]],
      nameNepali: ['', [Validators.required]],
      pensionerType: ['', [Validators.required]],
      level: ['', [Validators.required, Validators.pattern(/^[1-9]\d*$/)]],
      isActive: [true]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.postForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Form Submission --------------------------- */
  
  onSubmit(): void {
    if (this.postForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      const formData = this.postForm.value;
      
      if (this.isEditing) {
        // Update existing post
        const index = this.pensionerPosts.findIndex(p => p.id === formData.id);
        if (index !== -1) {
          this.pensionerPosts[index] = formData;
        }
      } else {
        // Add new post
        const newId = 'POST' + (this.pensionerPosts.length + 1).toString().padStart(3, '0');
        this.pensionerPosts.push({
          ...formData,
          id: newId
        });
      }

      this.isSubmitting = false;
      this.resetForm();
    }, 1500);
  }

  /* ----------------------------- Edit Post ------------------------------- */
  
  onEdit(post: PensionerPost): void {
    this.isEditing = true;
    this.postForm.patchValue(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.postForm.reset({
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
  
  toggleStatus(post: PensionerPost): void {
    // TODO: Replace with actual backend service call
    post.isActive = !post.isActive;
  }

  /* --------------------------- Get Type Name ----------------------------- */
  
  getTypeName(typeId: string): string {
    const type = this.PENSIONER_TYPES.find(t => t.id === typeId);
    return type ? type.nameNepali : '';
  }
}