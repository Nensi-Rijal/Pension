import { CommonModule, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

// --- Interfaces for Type Safety ---

interface Bank {
  code: string;
  name: string;
}

interface Branch {
  code: string;
  name: string;
  bankCode: string;
}

/**
 * Represents the structure for a single row in the results table.
 */
interface PensionResult {
  pensionerId: string;
  name: string;
  pensionAmount: number;
  increment: number;
  totalAmount: number;
  status: 'Generated' | 'Increment' | 'Updated';
}

@Component({
  selector: 'app-monthly-pension-generate',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass],
  templateUrl: './monthly-pension-generate.html',
})
export class MonthlyPensionGenerate implements OnInit {
  pensionForm!: FormGroup;

  // --- UI State Flags ---
  isProcessing = false;
  actionType: 'PENSION' | 'INCREMENT' | 'UPDATE' | null = null;

  /**
   * A flag to control the visibility of the results table. It becomes true
   * after a process is successfully completed.
   */
  showResults = false;

  /**
   * An array to hold the generated data for the results table.
   */
  pensionResults: PensionResult[] = [];

  // --- Dummy Data (to be replaced by backend services) ---
  readonly MAIN_BANKS: Bank[] = [
    { code: 'NBL', name: 'नेपाल बैंक लि. (Nepal Bank Ltd.)' },
    { code: 'RBB', name: 'राष्ट्रिय बाणिज्य बैंक लि. (Rastriya Banijya Bank Ltd.)' },
    { code: 'PPO', name: 'निवृत्तभरण व्यवस्थापन कार्यालय (Pension Management Office)' },
  ];

  private allBranches: Branch[] = [
    { code: 'NBL_KTM', name: 'Kathmandu Branch', bankCode: 'NBL' },
    { code: 'NBL_PKR', name: 'Pokhara Branch', bankCode: 'NBL' },
    { code: 'RBB_BKT', name: 'Bhaktapur Branch', bankCode: 'RBB' },
    { code: 'RBB_LTP', name: 'Lalitpur Branch', bankCode: 'RBB' },
    { code: 'PPO_HO', name: 'Head Office', bankCode: 'PPO' },
  ];

  public branches: Branch[] = [];
  readonly YEARS: number[] = [2024, 2025, 2026];
  readonly MONTHS: string[] = [
    'Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 
    'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
  ];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initializeForm();
    this.onBankChange();
  }

  private initializeForm(): void {
    this.pensionForm = this.fb.group({
      mainBank: ['', [Validators.required]],
      branch: ['', [Validators.required]],
      year: ['', [Validators.required]],
      month: ['', [Validators.required]],
    });
  }

  private onBankChange(): void {
    this.pensionForm.get('mainBank')?.valueChanges.subscribe((bankCode) => {
      this.branches = this.allBranches.filter(
        (b) => b.bankCode === bankCode
      );
      this.pensionForm.get('branch')?.setValue('');
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.pensionForm.get(field);
    return !!(
      control &&
      control.invalid &&
      (control.dirty || control.touched)
    );
  }

  onGeneratePension(): void {
    this.handleProcess('PENSION');
  }

  onGenerateIncrement(): void {
    this.handleProcess('INCREMENT');
  }

  onUpdatePensionAmount(): void {
    this.handleProcess('UPDATE');
  }

  private handleProcess(type: 'PENSION' | 'INCREMENT' | 'UPDATE'): void {
    if (this.pensionForm.invalid) {
      this.pensionForm.markAllAsTouched();
      return;
    }

    this.isProcessing = true;
    this.actionType = type;
    this.clearResults(); // Clear previous results before starting a new process

    console.log(`Starting process: ${type}`);
    console.log('Form Data:', this.pensionForm.value);

    setTimeout(() => {
      // --- Data Generation and Display Logic ---
      this.pensionResults = this.generateDummyData(type);
      this.showResults = true; // Show the results table
      this.isProcessing = false;
      this.actionType = null;
      console.log(`Process '${type}' completed successfully!`);
    }, 1500); // 1.5-second delay to simulate processing
  }

  /**
   * Generates a sample list of pension data based on the action type.
   * This function simulates what a backend service would return.
   * @param type The type of action performed.
   * @returns An array of `PensionResult` objects.
   */
  private generateDummyData(type: 'PENSION' | 'INCREMENT' | 'UPDATE'): PensionResult[] {
    const data: PensionResult[] = [];
    const pensioners = [
      { id: 'P00123', name: 'Ram Bahadur Thapa' },
      { id: 'P00456', name: 'Sita Devi Sharma' },
      { id: 'P00789', name: 'Gopal Prasad Adhikari' },
      { id: 'P01011', name: 'Manju Kumari Rai' },
    ];

    for (const p of pensioners) {
      let pensionAmount = 25000 + Math.random() * 5000;
      let increment = 0;
      let status: 'Generated' | 'Increment' | 'Updated' = 'Generated';

      switch (type) {
        case 'PENSION':
          increment = pensionAmount * 0.1; // 10% increment for regular generation
          status = 'Generated';
          break;
        case 'INCREMENT':
          pensionAmount = 0; // Only show the increment amount
          increment = 2500 + Math.random() * 500;
          status = 'Increment';
          break;
        case 'UPDATE':
          pensionAmount = 30000 + Math.random() * 4000; // A new, updated amount
          increment = 0; // No separate increment in this case
          status = 'Updated';
          break;
      }

      data.push({
        pensionerId: p.id,
        name: p.name,
        pensionAmount,
        increment,
        totalAmount: pensionAmount + increment,
        status,
      });
    }
    return data;
  }

  /**
   * Clears the results table and hides it from view.
   */
  clearResults(): void {
    this.pensionResults = [];
    this.showResults = false;
  }

  /**
   * Navigates the user back and clears any displayed results.
   */
  onCancel(): void {
    this.clearResults();
    this.router.navigate(['/system-admin']);
  }
}