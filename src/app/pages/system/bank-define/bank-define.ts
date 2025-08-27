import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BankService, Bank } from '../../../services/bank.service';

@Component({
  selector: 'app-bank-define',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bank-define.html'
})
export class BankDefine implements OnInit {
  bankForm: FormGroup;
  banks: Bank[] = [];
  isEditing = false;
  isSubmitting = false;
  editingBankId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private bankService: BankService
  ) {
    this.bankForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.loadBanks();
  }

  loadBanks() {
    this.bankService.getBanks().subscribe(banks => {
      this.banks = banks;
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.bankForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit() {
    if (this.bankForm.invalid) return;
    this.isSubmitting = true;
    const value = this.bankForm.value;
    if (this.isEditing && this.editingBankId !== null) {
      this.bankService.updateBank(this.editingBankId, value).subscribe(() => {
        this.loadBanks();
        this.resetForm();
        this.isSubmitting = false;
      });
    } else {
      this.bankService.addBank(value).subscribe(() => {
        this.loadBanks();
        this.resetForm();
        this.isSubmitting = false;
      });
    }
  }

  onEdit(bank: Bank) {
    this.isEditing = true;
    this.editingBankId = bank.id;
    this.bankForm.patchValue(bank);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetForm() {
    this.bankForm.reset({ name: '', code: '', isActive: true });
    this.isEditing = false;
    this.editingBankId = null;
    this.isSubmitting = false;
  }

  toggleStatus(bank: Bank) {
    bank.isActive = !bank.isActive;
    this.bankService.updateBank(bank.id, bank).subscribe(() => {
      this.loadBanks();
    });
  }

  deleteBank(bank: Bank) {
    if (confirm('Are you sure you want to delete this bank?')) {
      this.bankService.deleteBank(bank.id).subscribe(() => {
        this.loadBanks();
      });
    }
  }

  onCancel() {
    // navigation logic if needed
  }
}