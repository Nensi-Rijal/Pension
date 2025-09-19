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
import { PensionerRegistrationService } from '../../../services/pensioner-registration.service';

interface District {
  code: string; name: string;
}
interface Bank {
  code: string; name: string;
}
interface Branch {
  code: string; name: string; bankCode: string; districtCode: string;
}

@Component({
  selector: 'app-main-pensioner-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './main-pensioner-registration.html',
  styleUrl:'./main-pensioner-registration.css'
})
export class MainPensionerRegistration implements OnInit {
  currentStep = 1;
  totalSteps = 9;
  pensionerRegistrationForm!: FormGroup;
  availableDistricts: District[] = [];
  availableBanks: Bank[] = [];
  availableBranches: Branch[] = [];
  uploadedFiles: File[] = [];
  isDragOver = false;
  isSaving = false;
  isGeneratingVoucher = false;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private pensionerService: PensionerRegistrationService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.pensionerService.getNextPensionId().subscribe(res => {
      this.pensionerRegistrationForm.patchValue({ pensionId: res.data });
    });
    this.pensionerService.getDistricts().subscribe(res => {
      this.availableDistricts = res.data;
    });
    this.pensionerService.getBanks().subscribe(res => {
      this.availableBanks = res.data;
    });
  }

  private initializeForm(): void {
    this.pensionerRegistrationForm = this.fb.group({
      pensionId: ['', Validators.required],
      panNo: [''],
      sanketNo: ['', Validators.required],
      type: ['', Validators.required],
      category: ['', Validators.required],
      post: ['', Validators.required],
      level: ['', Validators.required],
      nameNep: ['', Validators.required],
      gender: ['', Validators.required],
      nameEng: ['', Validators.required],
      dateOfBirth: [''],
      provinceDistrict: [''],
      wardNo: [''],
      toleName: [''],
      localLevel: [''],
      phoneNo: ['', [Validators.pattern(/^\d{10}$/)]],
      retiredOffice: [''],
      retiredDate: ['', Validators.required],
      pensionAmount: ['', Validators.required],
      pensionScheme: ['', Validators.required],
      pensionStartDate: ['', Validators.required],
      endDate: [''],
      panNumber: [''],
      citizenshipNo: [''],
      nationalId: [''],
      bankName: [''],
      bankBranch: [''],
      calculationUpto: ['', Validators.required],
      festivalMonth: [''],
      newPensionAmt: ['', Validators.required],
      newPenStartDate: ['', Validators.required],
      status: ['Active', Validators.required],
      increment: [''],
      insuranceAmount: [''],
      remarks: ['']
    });
  }

  // File upload methods (unchanged from your template)
  onDragOver(event: DragEvent): void { event.preventDefault(); this.isDragOver = true; }
  onDragLeave(event: DragEvent): void { event.preventDefault(); this.isDragOver = false; }
  onDrop(event: DragEvent): void {
    event.preventDefault(); this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files) this.handleFiles(files);
  }
  triggerFileInput(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.click();
  }
  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.handleFiles(input.files);
  }
  private handleFiles(files: FileList): void {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png',
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (allowedTypes.includes(file.type)) {
        const exists = this.uploadedFiles.some(existingFile =>
          existingFile.name === file.name && existingFile.size === file.size
        );
        if (!exists) this.uploadedFiles.push(file);
      } else alert(`File type not allowed: ${file.name}`);
    }
  }
  removeFile(index: number): void { this.uploadedFiles.splice(index, 1); }
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024, sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // --- Dynamic bank branch load ---
  onBankChange(): void {
    const bankCode = this.pensionerRegistrationForm.get('bankName')?.value;
    if (bankCode) {
      this.pensionerService.getBankBranches(bankCode).subscribe(res => {
        this.availableBranches = res.data;
      });
    } else {
      this.availableBranches = [];
      this.pensionerRegistrationForm.patchValue({ bankBranch: '' });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.pensionerRegistrationForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.pensionerRegistrationForm.invalid) return;
    this.isSaving = true;
    this.isProcessing = true;

    const formFields = this.pensionerRegistrationForm.value;
    const formData = new FormData();
    Object.entries(formFields).forEach(([key, value]) => {
      if (value !== undefined && value !== null) formData.append(key, value as any);
    });
    this.uploadedFiles.forEach(file => formData.append('documents', file));

    this.pensionerService.registerPensioner(formData).subscribe({
      next: () => {
        this.isSaving = false;
        this.isProcessing = false;
        alert('Pensioner registered successfully!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isSaving = false;
        this.isProcessing = false;
        alert('Registration failed: ' + (err.error?.message || err.message));
      }
    });
  }

  onGenerateVoucher(): void {
    const pensionId = this.pensionerRegistrationForm.get('pensionId')?.value;
    if (!pensionId) { alert('Pension ID required'); return; }
    this.isGeneratingVoucher = true; this.isProcessing = true;
    this.pensionerService.downloadVoucher(pensionId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `voucher-${pensionId}.pdf`; a.click();
        window.URL.revokeObjectURL(url);
        this.isGeneratingVoucher = false; this.isProcessing = false;
      },
      error: () => {
        this.isGeneratingVoucher = false; this.isProcessing = false;
        alert('Voucher download failed');
      }
    });
  }

  onCreateNew(): void {
    const confirmed = confirm('Are you sure you want to create a new registration? All current data will be lost.');
    if (confirmed) {
      this.pensionerRegistrationForm.reset();
      this.uploadedFiles = [];
      this.pensionerService.getNextPensionId().subscribe(res => {
        this.pensionerRegistrationForm.patchValue({ pensionId: res.data });
      });
      this.pensionerRegistrationForm.patchValue({ status: 'Active', panNo: '' });
    }
  }

  onCancel(): void { this.router.navigate(['/dashboard']); }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }
}