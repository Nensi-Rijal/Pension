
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
import { SubPensionerRegistrationService } from '../../../services/sub-pensioner-registration.service';

interface District {
  code: string; name: string;
}
interface Bank {
  code: string; name: string;
}
interface Branch {
  code: string; name: string; bankCode: string; districtCode: string;
}
interface MainPensioner {
  pensionId: string; sanketNo: string; nameNep: string; nameEng: string;
  type: string; category: string; post: string; currentPension: number; // Corrected from pensionAmount to currentPension to match usage
  level: string; accountNo: string; retiredOffice: string; retiredDate: string;
}

@Component({
  selector: 'app-sub-pensioner-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './sub-pensioner-registration.html',
  styleUrl:'./sub-pensioner-registration.css'
})
export class SubPensionerRegistration implements OnInit {
  subPensionForm!: FormGroup;
  availableDistricts: District[] = [];
  availableBanks: Bank[] = [];
  availableBranches: Branch[] = [];
  mainPensionerInfo: MainPensioner | null = null;
  mainPensionerNotFound = false;
  isSaving = false;
  isLoadingVoucher = false;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private subPensionerService: SubPensionerRegistrationService
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.subPensionerService.getDistricts().subscribe(res => {
      this.availableDistricts = res.data;
    });
    this.subPensionerService.getBanks().subscribe(res => {
      this.availableBanks = res.data;
    });
  }

private initializeForm(): void {
  this.subPensionForm = this.fb.group({
    mainPID: ['', Validators.required],
    sanketNo: [{ value: '', disabled: true }],
    nameNep: [{ value: '', disabled: true }],
    nameEng: [{ value: '', disabled: true }],
    type: [{ value: '', disabled: true }],
    category: [{ value: '', disabled: true }],
    post: [{ value: '', disabled: true }],
    currentPension: [{ value: '', disabled: true }],
    level: [{ value: '', disabled: true }],
    accountNo: [{ value: '', disabled: true }],
    retiredOffice: [{ value: '', disabled: true }],
    retiredDate: [{ value: '', disabled: true }],
    dateOfDeath: [{ value: '', disabled: true }],
    subPID: [{ value: '', disabled: true }, Validators.required],
    pStartDate: [{ value: '', disabled: true }, Validators.required],
    subNameNep: [{ value: '', disabled: true }, Validators.required],
    subNameEng: [{ value: '', disabled: true }, Validators.required],
    endDate: [{ value: '', disabled: true }],
    gender: [{ value: '', disabled: true }],
    relation: [{ value: '', disabled: true }],
    panNo: [{ value: '', disabled: true }],
    citizenshipNo: [{ value: '', disabled: true }],
    nationalId: [{ value: '', disabled: true }],
    address: [{ value: '', disabled: true }],
    dateOfBirth: [{ value: '', disabled: true }],
    pensionScheme: [{ value: '', disabled: true }],
    pensionAmount: [{ value: '', disabled: true }, Validators.required],
    bankName: [{ value: '', disabled: true }, Validators.required],
    bankBranch: [{ value: '', disabled: true }],
    district: [{ value: '', disabled: true }],
    phoneNo: [{ value: '', disabled: true }],
    calculationUpto: [{ value: '', disabled: true }],
    newPenAmt: [{ value: '', disabled: true }, Validators.required],
    status: [{ value: 'Active', disabled: true }],
    receivePercent: [{ value: '', disabled: true }],
    remarks: [{ value: '', disabled: true }],
    insuranceAmount: [{ value: '', disabled: true }],
    disableMarried: [{ value: false, disabled: true }],
    newPenStartDate: [{ value: '', disabled: true }]
  });
}


  // --- Dynamic bank branch load ---
  onBankChange(): void {
    const bankCode = this.subPensionForm.get('bankName')?.value;
    if (bankCode) {
      this.subPensionerService.getBankBranches(bankCode).subscribe(res => {
        this.availableBranches = res.data;
      });
    } else {
      this.availableBranches = [];
      this.subPensionForm.patchValue({ bankBranch: '' });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.subPensionForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onFindMainPensioner(): void {
    const mainPID = this.subPensionForm.get('mainPID')?.value?.trim();
    if (!mainPID) {
      this.mainPensionerInfo = null;
      this.mainPensionerNotFound = false;
      return;
    }
    this.mainPensionerNotFound = false;
    this.mainPensionerInfo = null;
    this.isProcessing = true;
    this.subPensionerService.getMainPensionerById(mainPID).subscribe({
      next: (res) => {
        const found = res.data;
        if (found) {
          this.mainPensionerInfo = found;
          this.mainPensionerNotFound = false;
          this.subPensionForm.patchValue({
            sanketNo: found.sanketNo,
            nameNep: found.nameNep,
            nameEng: found.nameEng,
            type: found.type,
            category: found.category,
            post: found.post,
            currentPension: found.currentPension, // Patched from found.currentPension
            level: found.level,
            accountNo: found.accountNo,
            retiredOffice: found.retiredOffice,
            retiredDate: found.retiredDate
          });
          // Fetch next subPID and set it
          this.subPensionerService.getNextSubPensionerId().subscribe(res2 => {
            this.subPensionForm.patchValue({ subPID: res2.data });
          });
          // Enable dependent fields once main pensioner is found
[
  'dateOfDeath', 'subPID', 'pStartDate', 'subNameNep', 'subNameEng',
  'endDate', 'gender', 'relation', 'panNo', 'citizenshipNo',
  'nationalId', 'address', 'dateOfBirth', 'pensionScheme',
  'pensionAmount', 'bankName', 'bankBranch', 'district', 'phoneNo',
  'calculationUpto', 'newPenAmt', 'status', 'receivePercent',
  'remarks', 'insuranceAmount', 'disableMarried', 'newPenStartDate'
].forEach(ctrl => this.subPensionForm.get(ctrl)?.enable());

        } else {
          this.mainPensionerInfo = null;
          this.mainPensionerNotFound = true;
          this.clearMainPensionerFields();
        }
        this.isProcessing = false;
      },
      error: () => {
        this.mainPensionerInfo = null;
        this.mainPensionerNotFound = true;
        this.clearMainPensionerFields();
        this.isProcessing = false;
      }
    });
  }

  private clearMainPensionerFields(): void {
    this.subPensionForm.patchValue({
      sanketNo: '',
      nameNep: '',
      nameEng: '',
      type: '',
      category: '',
      post: '',
      currentPension: '',
      level: '',
      accountNo: '',
      retiredOffice: '',
      retiredDate: '',
      dateOfDeath: ''
    });
    [
  'dateOfDeath', 'subPID', 'pStartDate', 'subNameNep', 'subNameEng',
  'endDate', 'gender', 'relation', 'panNo', 'citizenshipNo',
  'nationalId', 'address', 'dateOfBirth', 'pensionScheme',
  'pensionAmount', 'bankName', 'bankBranch', 'district', 'phoneNo',
  'calculationUpto', 'newPenAmt', 'status', 'receivePercent',
  'remarks', 'insuranceAmount', 'disableMarried', 'newPenStartDate'
].forEach(ctrl => this.subPensionForm.get(ctrl)?.disable());

  }

  onMainPIDChange(): void {
    this.mainPensionerNotFound = false;
    this.mainPensionerInfo = null;
    this.clearMainPensionerFields();
  }

  onSubmit(): void {
    if (this.subPensionForm.invalid || !this.mainPensionerInfo) return;
    this.isSaving = true;
    this.isProcessing = true;

    const payload = {
      mainPensionId: this.subPensionForm.get('mainPID')?.value,
      subPensionId: this.subPensionForm.get('subPID')?.value,
      ...this.subPensionForm.value // Add all other fields
    };

    this.subPensionerService.registerSubPensioner(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.isProcessing = false;
        alert('Sub-pensioner registered successfully!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isSaving = false;
        this.isProcessing = false;
        alert('Registration failed: ' + (err.error?.message || err.message));
      }
    });
  }

  onViewVoucher(): void {
    const subPensionId = this.subPensionForm.get('subPID')?.value;
    if (!subPensionId) { alert('Sub PID required'); return; }
    this.isLoadingVoucher = true; this.isProcessing = true;
    this.subPensionerService.downloadVoucher(subPensionId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `voucher-${subPensionId}.pdf`; a.click();
        window.URL.revokeObjectURL(url);
        this.isLoadingVoucher = false; this.isProcessing = false;
      },
      error: () => {
        this.isLoadingVoucher = false; this.isProcessing = false;
        alert('Voucher download failed');
      }
    });
  }

  onCancel(): void { this.router.navigate(['/dashboard']); }
}