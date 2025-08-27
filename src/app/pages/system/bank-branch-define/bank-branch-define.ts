import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BankService, Bank } from '../../../services/bank.service';
import { BankBranchService, BankBranch } from '../../../services/bank-branch.service';
import { HttpClient } from '@angular/common/http';

interface District {
  code: string;
  name: string;
}

@Component({
  selector: 'app-bank-branch-define',
  standalone: true,
  templateUrl: './bank-branch-define.html',
  imports: [CommonModule, ReactiveFormsModule],
})
export class BankBranchDefine implements OnInit {
  branchForm: FormGroup;
  isEditing = false;
  isSubmitting = false;
  editingBranchId: number | null = null;

  banks: Bank[] = [];
  districts: District[] = [];
  branches: BankBranch[] = [];

  constructor(
    private fb: FormBuilder,
    private bankService: BankService,
    private bankBranchService: BankBranchService,
    private http: HttpClient
  ) {
    this.branchForm = this.fb.group({
      bankCode: ['', Validators.required],
      code: ['', Validators.required],
      name: ['', Validators.required],
      districtCode: ['', Validators.required],
      isActive: [true],
    });
  }

  ngOnInit() {
    this.loadBanks();
    this.loadDistricts();
    this.loadBranches();
  }

  loadBanks() {
    this.bankService.getBanks().subscribe(banks => {
      this.banks = banks;
    });
  }

  loadDistricts() {
    this.http.get<any>('/api/system-users/districts').subscribe(res => {
      this.districts = res.data;
    });
  }

  loadBranches() {
    this.bankBranchService.getBranches().subscribe(branches => {
      this.branches = branches;
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.branchForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit() {
    if (this.branchForm.invalid) return;
    this.isSubmitting = true;
    const value = this.branchForm.value;
    const selectedBank = this.banks.find(b => b.code === value.bankCode);
    const payload = {
  code: value.code,
  name: value.name,
  bankCode: value.bankCode, // <-- just the code
  districtCode: value.districtCode,
  isActive: value.isActive
};
    if (this.isEditing && this.editingBranchId !== null) {
      this.bankBranchService.updateBranch(this.editingBranchId, payload).subscribe(() => {
        this.loadBranches();
        this.resetForm();
        this.isSubmitting = false;
      });
    } else {
      this.bankBranchService.addBranch(payload).subscribe(() => {
        this.loadBranches();
        this.resetForm();
        this.isSubmitting = false;
      });
    }
  }

  onEdit(branch: BankBranch) {
  this.isEditing = true;
  this.editingBranchId = branch.id;
  this.branchForm.patchValue({
    bankCode: branch.bankCode, // <-- FIXED
    code: branch.code,
    name: branch.name,
    districtCode: branch.districtCode,
    isActive: branch.isActive
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

  resetForm() {
    this.branchForm.reset({ bankCode: '', code: '', name: '', districtCode: '', isActive: true });
    this.isEditing = false;
    this.editingBranchId = null;
    this.isSubmitting = false;
  }

  toggleStatus(branch: BankBranch) {
    branch.isActive = !branch.isActive;
    this.bankBranchService.updateBranch(branch.id, branch).subscribe(() => {
      this.loadBranches();
    });
  }

  deleteBranch(branch: BankBranch) {
    if (confirm('Are you sure you want to delete this branch?')) {
      this.bankBranchService.deleteBranch(branch.id).subscribe(() => {
        this.loadBranches();
      });
    }
  }

  getBankName(bankCode: string): string {
    const bank = this.banks.find(b => b.code === bankCode);
    return bank ? bank.name : bankCode;
  }

  getDistrictName(districtCode: string): string {
    const dist = this.districts.find(d => d.code === districtCode);
    return dist ? dist.name : districtCode;
  }

  onCancel() {
    // navigation logic if needed
  }
}