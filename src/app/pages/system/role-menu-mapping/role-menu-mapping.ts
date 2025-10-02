import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ViewChild } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CommonService } from '../../../_services/common.service';
import { MenuService } from '../../../_services/menu.service';
import { UtilsService } from '../../../_services/utils.service';
import { MatSort, Sort } from '@angular/material/sort';
import { forkJoin } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { SharedModule } from '../../../shared/shared-module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-role-menu-mapping',
  imports: [SharedModule,CommonModule],
  templateUrl: './role-menu-mapping.html',
  styleUrl: './role-menu-mapping.css',
})
export class RoleMenuMapping {
  isLoading = false;
  dataSource: any = [];

  roleList: any[] = [];
  mainMenuList: any[] = [];
  subMenuList: any[] = [];
  displayedColumns: string[] = ['SN', 'buttonMenu', 'Action'];
  tableForm: FormGroup;

  constructor(
    private _liveAnnouncer: LiveAnnouncer,
    public dialog: MatDialog,
    private fb: FormBuilder,
    private commonService: CommonService,
    private menuService: MenuService,
    private utilService: UtilsService
  ) {
    this.tableForm = this.fb.group({
      roleId: ['', Validators.required],
      menuMainId: [''],
      menuSubId: [''],
      menu: this.fb.array([]),
    });
  }

  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit() {
    this.loadInitialData();
  }

  get menuFormArray() {
    return this.tableForm.get('menu') as FormArray;
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActiveRoles(),
      this.menuService.getAllMainMenu(),
    ]).subscribe({
      next: ([roleData, mainMenuData]) => {
        this.roleList = roleData;
        this.mainMenuList = mainMenuData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  onMenuMainChange() {
    const menuMain = this.tableForm.get('menuMainId')?.value;
    if (menuMain == '') return;

    this.subMenuList = [];
    this.tableForm.get('subMenuId')?.setValue('');
    this.getActiveSubMenuByMainMenu(menuMain);
  }

  private getActiveSubMenuByMainMenu(menuMainId: number) {
    this.isLoading = true;
    this.menuService.getAllSubMenuByMain(menuMainId).subscribe({
      next: (data) => {
        this.subMenuList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  public getButtonMenuForRole() {
    const role = this.tableForm.get('roleId')?.value;
    const menuSubId = this.tableForm.get('menuSubId')?.value;
    if (role == '' || menuSubId == '') return;

    this.isLoading = true;
    this.menuService.getButtonMenuForRole(role, menuSubId).subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource<any>(data);
        this.getData(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getData(data: any[]) {
    this.menuFormArray.clear();
    data.map((item: any) => {
      this.menuFormArray.push(this.createUserRoleMenuMap(item));
    });
    this.tableForm.setControl('menu', this.menuFormArray);
  }

  private createUserRoleMenuMap(item: any = {}): FormGroup {
    return this.fb.group({
      id: new FormControl(item.id),
      roleId: new FormControl(item.role_id),
      menuButtonId: new FormControl(item.menu_button_id),
      statusId: new FormControl(item.status_id),
    });
  }

  updateMenuMapping(rowIndex: number, checked: boolean) {
    if (checked) this.addMapMenu(rowIndex);
    else this.removeMapMenu(rowIndex);
  }

  private addMapMenu(rowIndex: number) {
    this.menuFormArray.at(rowIndex).get('statusId')?.setValue(1);
  }

  private removeMapMenu(rowIndex: number) {
    this.menuFormArray.at(rowIndex).get('statusId')?.setValue(0);
  }

  save() {
    this.isLoading = true;
    this.menuService.saveRoleMenuMapping(this.tableForm.value).subscribe({
      next: (data) => {
        this.utilService.openSnackBar(data.message);
        this.getButtonMenuForRole();
      },
      error: (err) => {
        this.utilService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
