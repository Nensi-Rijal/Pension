// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import {
//   ReactiveFormsModule,
//   FormsModule,
//   FormBuilder,
//   FormGroup,
//   Validators
// } from '@angular/forms';
// import { BranchUserTransferService } from '../../../services/branch-user-transfer-service';

// interface Branch {
//   id: number;
//   code: string;
//   name: string;
// }

// interface EmployeeInfo {
//   employeeNo: string;
//   name: string;
//   designation: string;
//   currentBranchId: number;
//   currentBranchName: string;
//   email: string;
// }

// @Component({
//   selector: 'app-branch-user-migration',
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule],
//   templateUrl: './branch-user-transfer.html'
// })
// export class BranchUserTransfer implements OnInit {
//   userMigrationForm!: FormGroup;

//   availableBranches: Branch[] = [];
//   employeeInfo: EmployeeInfo | null = null;

//   isTransferring = false;
//   isRemovingPassword = false;
//   isProcessing = false;
//   employeeNotFound = false;

//   constructor(
//     private fb: FormBuilder,
//     private router: Router,
//     private transferService: BranchUserTransferService
//   ) {
//     this.initializeForm();
//   }

//   ngOnInit(): void {
//     this.loadBranches();
//   }

//   private initializeForm(): void {
//     this.userMigrationForm = this.fb.group({
//       employeeNo: ['', Validators.required],
//       previousBranch: ['', Validators.required],
//       newBranch: ['', Validators.required]
//     });
//   }

//   loadBranches(): void {
//     this.transferService.getBranches().subscribe({
//       next: (branches: Branch[]) => {
//         this.availableBranches = branches;
//       },
//       error: () => {
//         this.availableBranches = [];
//         alert('Failed to load branches');
//       }
//     });
//   }

//   onEmployeeSearch(): void {
//     const empNo = this.userMigrationForm.get('employeeNo')?.value?.trim();
//     if (!empNo) {
//       this.employeeInfo = null;
//       this.employeeNotFound = false;
//       return;
//     }
//     this.employeeNotFound = false;
//     this.employeeInfo = null;
//     this.isProcessing = true;

//     this.transferService.getEmployeeByNo(empNo).subscribe({
//       next: (employee: EmployeeInfo) => {
//         this.employeeInfo = employee;
//         this.employeeNotFound = false;
//         this.isProcessing = false;
//         // Auto-populate previous branch
//         this.userMigrationForm.patchValue({
//           previousBranch: employee.currentBranchId
//         });
//       },
//       error: () => {
//         this.employeeInfo = null;
//         this.employeeNotFound = true;
//         this.isProcessing = false;
//         this.userMigrationForm.patchValue({
//           previousBranch: '',
//           newBranch: ''
//         });
//       }
//     });
//   }

//   onEmployeeNoChange(): void {
//     this.employeeNotFound = false;
//     this.employeeInfo = null;
//   }

//   onSubmit(): void {
//     if (this.userMigrationForm.invalid || !this.employeeInfo) return;
//     const formData = this.userMigrationForm.value;
//     this.isProcessing = true;

//     // Ensure we send number, not string
//     const newBranchId = Number(formData.newBranch);

//     this.transferService.transferUser({
//       employeeNo: formData.employeeNo,
//       newBranchId: newBranchId,
//       transferredBy: this.getLoggedInUsername(),
//       remarks: ''
//     }).subscribe({
//       next: () => {
//         this.isProcessing = false;
//         alert('User transferred successfully!');
//         this.router.navigate(['/dashboard']);
//       },
//       error: (err) => {
//         this.isProcessing = false;
//         alert('Transfer failed: ' + (err.error?.message || err.message));
//       }
//     });
//   }

//   onRemovePassword(): void {
//     if (!this.employeeInfo) return;

//     const confirmed = confirm(
//       `Are you sure you want to remove password for ${this.employeeInfo.name}?`
//     );
//     if (!confirmed) return;

//     this.isRemovingPassword = true;
//     this.isProcessing = true;
//     this.transferService.removePassword(this.employeeInfo.employeeNo).subscribe({
//       next: () => {
//         this.isRemovingPassword = false;
//         this.isProcessing = false;
//         alert('Password removed successfully!');
//       },
//       error: (err) => {
//         this.isRemovingPassword = false;
//         this.isProcessing = false;
//         alert('Password remove failed: ' + (err.error?.message || err.message));
//       }
//     });
//   }

//   onCancel(): void {
//     this.router.navigate(['/dashboard']);
//   }

//   private getLoggedInUsername(): string {
//     return 'admin';
//   }

//   isFieldInvalid(fieldName: string): boolean {
//     const control = this.userMigrationForm.get(fieldName);
//     return !!(control && control.invalid && (control.dirty || control.touched));
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import {
  BranchUserTransferService,
  Branch,
  EmployeeInfo
} from '../../../services/branch-user-transfer-service';

@Component({
  selector: 'app-branch-user-migration',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './branch-user-transfer.html'
})
export class BranchUserTransfer implements OnInit {
  userMigrationForm!: FormGroup;

  availableBranches: Branch[] = [];
  employeeInfo: EmployeeInfo | null = null;

  isTransferring = false;
  isRemovingPassword = false;
  isProcessing = false;
  employeeNotFound = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private transferService: BranchUserTransferService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadBranches();
  }

  private initializeForm(): void {
    this.userMigrationForm = this.fb.group({
      employeeNo: ['', Validators.required],
      previousBranch: ['', Validators.required],
      newBranch: ['', Validators.required]
    });
  }

  loadBranches(): void {
    this.transferService.getBranches().subscribe({
      next: (branches: Branch[]) => {
        this.availableBranches = branches;
      },
      error: () => {
        this.availableBranches = [];
        alert('Failed to load branches');
      }
    });
  }

  onEmployeeSearch(): void {
    const empNo = this.userMigrationForm.get('employeeNo')?.value?.trim();
    if (!empNo) {
      this.employeeInfo = null;
      this.employeeNotFound = false;
      return;
    }
    this.employeeNotFound = false;
    this.employeeInfo = null;
    this.isProcessing = true;

    this.transferService.getEmployeeByNo(empNo).subscribe({
      next: (employee: EmployeeInfo) => {
        this.employeeInfo = employee;
        this.employeeNotFound = false;
        this.isProcessing = false;
        // Auto-populate previous branch as string for select
        this.userMigrationForm.patchValue({
          previousBranch: String(employee.currentBranchId)
        });
      },
      error: () => {
        this.employeeInfo = null;
        this.employeeNotFound = true;
        this.isProcessing = false;
        this.userMigrationForm.patchValue({
          previousBranch: '',
          newBranch: ''
        });
      }
    });
  }

  onEmployeeNoChange(): void {
    this.employeeNotFound = false;
    this.employeeInfo = null;
  }

  onSubmit(): void {
    if (this.userMigrationForm.invalid || !this.employeeInfo) return;
    const formData = this.userMigrationForm.value;
    this.isProcessing = true;
    this.isTransferring = true;

    // Ensure we send number, not string
    const newBranchId = Number(formData.newBranch);

    this.transferService.transferUser({
      employeeNo: formData.employeeNo,
      newBranchId: newBranchId,
      transferredBy: this.getLoggedInUsername(),
      remarks: ''
    }).subscribe({
      next: () => {
        this.isProcessing = false;
        this.isTransferring = false;
        alert('User transferred successfully!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isProcessing = false;
        this.isTransferring = false;
        alert('Transfer failed: ' + (err.error?.message || err.message));
      }
    });
  }

  onRemovePassword(): void {
    if (!this.employeeInfo) return;

    const confirmed = confirm(
      `Are you sure you want to remove password for ${this.employeeInfo.name}?`
    );
    if (!confirmed) return;

    this.isRemovingPassword = true;
    this.isProcessing = true;
    this.transferService.removePassword(this.employeeInfo.employeeNo).subscribe({
      next: () => {
        this.isRemovingPassword = false;
        this.isProcessing = false;
        alert('Password removed successfully!');
      },
      error: (err) => {
        this.isRemovingPassword = false;
        this.isProcessing = false;
        alert('Password remove failed: ' + (err.error?.message || err.message));
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  private getLoggedInUsername(): string {
    return 'admin';
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.userMigrationForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}