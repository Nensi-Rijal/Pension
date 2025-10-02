import { Component, ViewChild } from '@angular/core';
import { AddUserComponent } from '../add-user/add-user.component';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../shared/shared-module';
import { UtilsService } from '../../../_services/utils.service';
import { defaultDialogConfig } from '../../../_configs/default_dialog_config';
import { UserService } from '../../../_services/user.service';
import { AssignedRolesComponent } from '../assigned-roles/assigned-roles.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [SharedModule, CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = [
    'sn',
    'username',
    'fullName',
    'office_name_nep',
    'mobile_no',
    'status_name_nep',
    'Action',
  ];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private userService: UserService,
    private utilsService: UtilsService
  ) { }

  applyFilter(input: HTMLInputElement) {
    const filterValue = input.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {
    this.getAll();
  }

  private getAll() {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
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

  openSaveDialog(): void {
    this.editId = '';
    this.titleText = 'Add User';
    this.isEdit = false;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  openEditDialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update User';
    this.isEdit = true;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  showDialogAdd(id: string, titleText: String, isEdit: boolean): void {
    const dialogRef = this.dialog.open(AddUserComponent, {
      ...defaultDialogConfig,
      width: '65vw',
      data: {
        id: id,
        isEdit: isEdit,
        titleText: titleText,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getAll();
      }
    });
  }

  showAssignedRolesdialog(
    id: number,
    fullName: string,
    username: string
  ): void {
    this.editId = id;
    this.titleText = 'Manage Roles';
    this.isEdit = true;
    this.showAssignedRolesdialogBox(
      this.editId,
      this.titleText,
      this.isEdit,
      fullName,
      username
    );
  }

  showAssignedRolesdialogBox(
    id: string,
    titleText: String,
    isEdit: boolean,
    fullName: string,
    username: string
  ): void {
    const dialogRef = this.dialog.open(AssignedRolesComponent, {
      ...defaultDialogConfig,
      width: '65vw',
      data: {
        id: id,
        isEdit: isEdit,
        titleText: titleText,
        fullName: fullName,
        username: username,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 'Save') {
        this.getAll();
      }
    });
  }
}
