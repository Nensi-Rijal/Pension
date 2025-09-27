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

@Component({
  selector: 'app-add-user',
  imports: [SharedModule, ReactiveFormsModule, MatDividerModule, MatSelectModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
})
export class AddUserComponent {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';

  roleList: any[] = [];
  statusList: any;
  userGroupList: any;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddUserComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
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
      officeCode: ['', Validators.required],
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
      this.commonService.getActiveRoles(),
      this.commonService.getStatusList(),
      this.commonService.getActiveUserGroup(),
    ]).subscribe({
      next: ([roleData, statusData, userGroupData]) => {
        this.roleList = roleData;
        this.statusList = statusData;

        this.userGroupList = userGroupData;
        // this.wardList.push({ id: 100, name: 'All' });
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
    if (!this.hasWardBeenAssignedForCreator()) {
      this.utilsService.openSnackBar('Please Assign Ward To Creator Role');
      return;
    }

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
    if (!this.hasWardBeenAssignedForCreator()) {
      this.utilsService.openSnackBar('Please Assign Ward To Creator Role');
      return;
    }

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

  hasWardBeenAssignedForCreator() {
    const roleId = this.entryForm.get('roleId')?.value;
    const wardId = this.entryForm.get('wardId')?.value;

    if (roleId == 2 && !wardId) return false;
    return true;
  }

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
