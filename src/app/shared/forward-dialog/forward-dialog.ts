import { Component, Inject } from '@angular/core';
import { SharedModule } from '../shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ForwardService } from '../../_services/forward.service';
import { UtilsService } from '../../_services/utils.service';
import { CommonService } from '../../_services/common.service';

@Component({
  selector: 'app-forward-dialog',
  imports: [SharedModule],
  templateUrl: './forward-dialog.html',
  styleUrl: './forward-dialog.css',
})
export class ForwardDialog {
  isLoading = false;
  title = 'के तपाई विवरण अगाडी पठाउन चाहनुहुन्छ ?';
  entryForm: FormGroup;
  receiveUserList: any[] = [];
  forwardableRoles: any[] = [];
  forwardableFilteredRoles: any[] = [];

  constructor(
    private dialogRef: MatDialogRef<ForwardDialog>,
    private fb: FormBuilder,
    private forwardService: ForwardService,
    private commonService: CommonService,
    private utilsService: UtilsService,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
  ) {
    this.entryForm = this.fb.group({
      forwardId: [''],
      formTypeId: ['', Validators.required],
      masterId: ['', Validators.required],
      sourceStage: ['', Validators.required],
      receiveRole: ['', Validators.required],
      receiveStage: ['', Validators.required],
      receiveUserId: ['', Validators.required],
      note: ['', Validators.required],
      actionDate: ['', Validators.required],
    });

    this.entryForm.get('formTypeId')?.setValue(dialogData.formTypeId);
    this.entryForm.get('masterId')?.setValue(dialogData.masterId);
    this.entryForm.get('sourceStage')?.setValue(dialogData.sourceStage);
    this.entryForm.get('forwardId')?.setValue(dialogData.forwardId);
    this.entryForm.get('actionDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
  }

  ngOnInit(): void {
    this.getForwardDataRoles();
  }

  private getStageCodeForRole(role: string): number {
    switch (role) {
      case 'PMO_CREATOR':
        return 1;
      case 'PMO_REVIEWER':
        return 2;
      case 'PMO_APPROVER':
        return 3;
      case 'BANK_CREATOR':
        return 5;
      case 'BANK_REVIEWER':
        return 6;
      case 'BANK_APPROVER':
        return 7;
      case 'DTCO_CREATOR':
        return 9;
      case 'DTCO_REVIEWER':
        return 10;
      case 'DTCO_APPROVER':
        return 11;
      default:
        return 0;
    }
  }

  saveForward() {
    this.isLoading = true;
    this.forwardService.saveForward(this.entryForm.value).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.dialogRef.close('Save');
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getForwardDataRoles() {
    this.isLoading = true;
    this.commonService.getActiveRoles().subscribe({
      next: (data) => {
        this.forwardableRoles = data;
        this.filterForwardableRoles();
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private filterForwardableRoles() {
    const userRole = sessionStorage.getItem('USER_ROLE');
    let roles: string[] = [];
    if (userRole === 'PMO_CREATOR') {
      roles = ['PMO_REVIEWER', 'PMO_APPROVER'];
    } else if (userRole === 'PMO_REVIEWER') {
      roles = ['PMO_APPROVER'];
    } else if (userRole === 'BANK_CREATOR') {
      roles = ['BANK_REVIEWER', 'BANK_APPROVER'];
    } else if (userRole === 'BANK_REVIEWER') {
      roles = ['BANK_APPROVER'];
    } else if (userRole === 'DTCO_CREATOR') {
      roles = ['DTCO_REVIEWER', 'DTCO_APPROVER'];
    } else if (userRole === 'DTCO_REVIEWER') {
      roles = ['DTCO_APPROVER'];
    }

    this.forwardableFilteredRoles = this.forwardableRoles.filter((x) => roles.includes(x.name));
  }

  onRoleChange() {
    const receiveRole = this.entryForm.get('receiveRole')?.value;
    if (receiveRole == '') return;

    const receiveStage = this.getStageCodeForRole(receiveRole);
    if (receiveStage == null) return;
    this.entryForm.get('receiveStage')?.setValue(receiveStage);

    this.entryForm.get('receiveUserId')?.setValue('');
    this.receiveUserList = [];
    this.getReceiveUsers(receiveRole);
  }

  getReceiveUsers(role: string) {
    this.isLoading = true;
    this.forwardService.getUsersByRole(role).subscribe({
      next: (data) => {
        this.receiveUserList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
