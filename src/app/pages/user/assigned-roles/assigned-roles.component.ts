import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { forkJoin } from 'rxjs';
import { SharedModule } from '../../../shared/shared-module';
import { CommonService } from '../../../services/common.service';
import { UtilsService } from '../../../services/utils.service';
import { UserService } from '../../../services/user.service';
import { MatTableDataSource } from '@angular/material/table';
import { Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';

@Component({
  selector: 'app-assigned-roles',
  imports: [SharedModule, ReactiveFormsModule, MatDividerModule, MatSelectModule],
  templateUrl: './assigned-roles.component.html',
  styleUrl: './assigned-roles.component.css',
})
export class AssignedRolesComponent {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'groupNameNep', 'officeCode', 'roleNameNep', 'roleNameEng', 'officeNameNep', 'statusNameNep'];
  roleList: any[] = [];
  statusList: any;
  userGroupList: any;
  currentusername: string = '';
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AssignedRolesComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private userService: UserService,
    private utilsService: UtilsService,
    private liveAnnouncer: LiveAnnouncer,
  ) {
    this.entryForm = this.fb.group({
      userId: [null, Validators.required],
      roleId: [null, Validators.required],
      officeCode: ['', Validators.required],
      status: ['', Validators.required],
    });

    this.editId = dialogData.id;
    console.log(this.editId, dialogData.id);
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.entryForm.get('userId')?.setValue(this.editId);
  }

  ngOnInit(): void {
    this.loadInitialData();
      this.getById();
      this.getAll();
  }

  get roleId() {
    return this.entryForm.get('roleId')?.value;
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActiveRoles(),
      this.commonService.getStatusList(),
    ]).subscribe({
      next: ([roleData, statusData]) => {
        this.roleList = roleData;
        this.statusList = statusData;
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
        console.log(data);
        this.currentusername = data.username;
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
    }
  }

  update() {
    this.isLoading = true;
    this.userService.updateUserRole(this.entryForm.value).subscribe({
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

   announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  getAll() {
    this.isLoading = true;
    this.userService.getAssignedRole(this.editId).subscribe({
      next: (data) => {
        console.log(data);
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
