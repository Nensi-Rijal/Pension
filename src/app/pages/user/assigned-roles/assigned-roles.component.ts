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
import { MatTableDataSource } from '@angular/material/table';
import { Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { OfficeService } from '../../../_services/offices.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assigned-roles',
  imports: [
    SharedModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatSelectModule,
    CommonModule
  ],
  templateUrl: './assigned-roles.component.html',
  styleUrl: './assigned-roles.component.css',
})
export class AssignedRolesComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText: string = '';

  userFullName: any;
  username: any;
  entryForm: FormGroup;
  dataSource = new MatTableDataSource<any>();

  tableColumnNames = [
    'sn',
   
    'officeCode',
    'officeName',
     'group',
    'role',
    'Action',
  ];

  roleList: any[] = [];
  statusList: any;
  userGroupList: any;
  officeTypeList: any[] = [];
  officeList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AssignedRolesComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private officeService: OfficeService,
    private userService: UserService,
    private utilsService: UtilsService,
    private liveAnnouncer: LiveAnnouncer
  ) {
    this.entryForm = this.fb.group({
      officeTypeId: [null, Validators.required],
      userGroupId: [null, Validators.required],
      userId: [null, Validators.required],
      roleId: [null, Validators.required],
      officeCode: [null, Validators.required],
      status: [1, Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.userFullName = dialogData.fullName;
    this.username = dialogData.username;
    this.entryForm.get('userId')?.setValue(this.editId);
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.getAll();
  }

  get roleId() {
    return this.entryForm.get('roleId')?.value;
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getStatusList(),
      this.officeService.getOfficeTypes(),
      this.commonService.getActiveUserGroup(),
    ]).subscribe({
      next: ([statusData, officeTypeData, userGroupData]) => {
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
    const userGroupId = this.entryForm.get('userGroupId')?.value;
    if (!userGroupId) return;

    this.entryForm.get('roleId')?.setValue(null);
    this.roleList = [];
    this.getRolesByUserGroup(userGroupId);
  }

  private getRolesByUserGroup(userGroupId: number) {
    this.isLoading = true;
    this.commonService.getActiveRolesByUserGroup(userGroupId).subscribe({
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
    const typeId = this.entryForm.get('officeTypeId')?.value;
    if (!typeId) return;

    this.entryForm.get('officeCode')?.setValue(null);
    this.officeList = [];
    this.getOfficesByType(typeId);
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

  addRole() {
    this.updateRole(this.entryForm.value);
  }

  removeRole(rowData: any) {
    const data = {
      userId: rowData.userId,
      roleId: rowData.roleId,
      officeCode: rowData.officeCode,
      status: 2,
    };
    this.updateRole(data);
  }

  private updateRole(data: any) {
    this.isLoading = true;
    this.userService.updateUserRole(data).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.getAll();
        this.entryForm.reset();
        this.entryForm.get('status')?.setValue(1);
        this.entryForm.get('userId')?.setValue(this.editId);
        this.isLoading = false;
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

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  private getAll() {
    this.isLoading = true;
    this.userService.getAssignedRole(this.editId).subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }
}
