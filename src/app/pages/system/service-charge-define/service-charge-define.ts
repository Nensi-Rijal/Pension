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

@Component({
  selector: 'app-service-charge-define',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './service-charge-define.html'
})
export class ServiceChargeDefine {
  
  /* ---------------------------------- Form --------------------------------- */
  serviceChargeForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSubmitting = false;
  
  /* ---------------------------- Service Charge History ---------------------------- */
  chargeHistory = [
    { id: 'CHG001', amount: 50.00, effectiveFrom: '2023-01-01', isActive: true },
    { id: 'CHG002', amount: 75.00, effectiveFrom: '2022-06-15', isActive: false },
    { id: 'CHG003', amount: 60.00, effectiveFrom: '2021-03-10', isActive: false }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  initializeForm(): void {
    this.serviceChargeForm = this.fb.group({
      chargeAmount: ['', [Validators.required, Validators.min(0)]],
      effectiveFrom: ['', [Validators.required]]
    });
  }

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.serviceChargeForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Form Submission --------------------------- */
  
  onSubmit(): void {
    if (this.serviceChargeForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    // TODO: Replace with actual backend service call
    setTimeout(() => {
      const formData = this.serviceChargeForm.value;
      const newId = 'CHG' + (this.chargeHistory.length + 1).toString().padStart(3, '0');
      
      // Deactivate all previous charges
      this.chargeHistory.forEach(item => item.isActive = false);
      
      // Add new charge
      this.chargeHistory.unshift({
        id: newId,
        amount: formData.chargeAmount,
        effectiveFrom: formData.effectiveFrom,
        isActive: true
      });

      this.isSubmitting = false;
      this.serviceChargeForm.reset();
    }, 1500);
  }

  /* ------------------------------ Cancel ---------------------------------- */
  
  onCancel(): void {
    this.router.navigate(['/system-admin']);
  }

  /* --------------------------- Format Currency ----------------------------- */
  
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  /* --------------------------- Format Date -------------------------------- */
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}