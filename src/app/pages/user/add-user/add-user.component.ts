import { Component, Inject } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { forkJoin } from 'rxjs';
import { SharedModule } from '../../../shared/shared-module';
import { CommonService } from '../../../_services/common.service';
import { UtilsService } from '../../../_services/utils.service';
import { UserService } from '../../../_services/user.service';
import { OfficeService } from '../../../_services/offices.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-user',
  imports: [
    SharedModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatSelectModule,
    CommonModule,
  ],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
})
export class AddUserComponent {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  messageMediums = [
    { value: 'SMS', id: 1 },
    { value: 'Email', id: 2 },
  ];

  officeTypeList: any[] = [];
  officeList: any[] = [];
  roleList: any[] = [];
  statusList: any;
  userGroupList: any;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddUserComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private officeService: OfficeService,
    private userService: UserService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      userGroupId: [null, Validators.required],
      roleId: [null, Validators.required],
      username: ['', Validators.required],
      fullName: ['', Validators.required],
      mobileNo: ['', Validators.required],
      email: [''],
      status: [null, Validators.required],
      officeTypeId: [null, Validators.required],
      officeCode: ['', Validators.required],
      messageMedium: ['', Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
  }

  ngOnInit(): void {
    this.loadInitialData();
    if (this.isEdit) {
      this.getById();
    }
  }

  get roleId() {
    return this.entryForm.get('roleId')?.value;
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getStatusList(),
      this.commonService.getActiveUserGroup(),
      this.officeService.getOfficeTypes(),
    ]).subscribe({
      next: ([statusData, userGroupData, officeTypeData]) => {
        this.statusList = statusData;
        this.officeTypeList = officeTypeData;
        this.userGroupList = userGroupData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onUserGroupChange() {
    const groupId = this.entryForm.get('userGroupId')?.value;
    if (!groupId) return;

    this.entryForm.get('roleId')?.setValue(null);
    this.roleList = [];
    this.getRolesByUserGroup(groupId);
  }

  private getRolesByUserGroup(groupId: number) {
    this.isLoading = true;
    this.commonService.getActiveRolesByUserGroup(groupId).subscribe({
      next: (data) => {
        this.roleList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onOfficeTypeChange() {
    const officeTypeId = this.entryForm.get('officeTypeId')?.value;
    if (!officeTypeId) return;

    this.entryForm.get('officeCode')?.setValue(null);
    this.officeList = [];
    this.getOfficesByType(officeTypeId);
  }

  private getOfficesByType(typeId: number) {
    this.isLoading = true;
    this.officeService.getActiveOfficeSummariesByType(typeId).subscribe({
      next: (data) => {
        this.officeList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getById() {
    this.isLoading = true;
    this.userService.getUserById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  save() {
    if (this.isEdit) {
      this.update();
    } else {
      this.add();
    }
  }

  private add() {
    this.isLoading = true;
    this.userService.addUser(this.entryForm.value).subscribe({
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

  update() {
    this.isLoading = true;
    this.userService.updateUser(this.editId, this.entryForm.value).subscribe({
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

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
