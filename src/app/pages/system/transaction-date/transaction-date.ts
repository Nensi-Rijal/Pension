import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-transaction-date',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transaction-date.html',
  standalone: true
})
export class TransactionDateComponent implements OnInit {
  transactionDateForm!: FormGroup;
  currentDate = new Date();

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.transactionDateForm = this.fb.group({
      backTransactionDate: ['', Validators.required],
      transactionDate: ['', Validators.required]
    });
    this.setDefaultDates();
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.transactionDateForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  setDefaultDates(): void {
    // Initialize both dates to current date
    const todayISO = this.currentDate.toISOString().substring(0, 10);
    this.transactionDateForm.patchValue({
      backTransactionDate: todayISO,
      transactionDate: todayISO
    });
  }

  onChangeDate(): void {
    // For demo: just reset both dates to current date/time
    this.currentDate = new Date();
    this.setDefaultDates();
  }
}
