import { Component, ViewChild } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { AddUserComponent } from '../add-user/add-user.component';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../shared/shared-module';
import { UtilsService } from '../../../services/utils.service';
import { defaultDialogConfig } from '../../../_configs/default_dialog_config';
import { UserService } from '../../../services/user.service';
import { AssignedRolesComponent } from '../assigned-roles/assigned-roles.component';

@Component({
  selector: 'app-user-list',
  imports: [SharedModule, MatMenuModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  dataSource = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'username', 'office_name_nep', 'status_name_nep', 'group_name_nep', 'mobile_no', 'email', 'Action'];

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private dialog: MatDialog,
    private userService: UserService,
    private utilsService: UtilsService
  ) {}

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

  getAll() {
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
      width: '800px',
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

  showAssignedRolesdialog(id: number): void {
    this.editId = id;
    this.titleText = 'Update User Assigned Roles';
    this.isEdit = true;
    this.showAssignedRolesdialogBox(this.editId, this.titleText, this.isEdit);
  }

  showAssignedRolesdialogBox(id: string, titleText: String, isEdit: boolean): void {
    const dialogRef = this.dialog.open(AssignedRolesComponent, {
      ...defaultDialogConfig,
      width: '800px',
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
}
