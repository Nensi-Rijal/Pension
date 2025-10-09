import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';
import { MatDialog } from '@angular/material/dialog';
import { defaultDialogConfig } from '../../../../_configs/default_dialog_config';
import { VertualPresenceRegister } from '../vertual-presence-register';

@Component({
  selector: 'app-vertual-presence-register-list',
  imports: [SharedModule],
  templateUrl: './vertual-presence-register-list.html',
  styleUrl: './vertual-presence-register-list.css'
})
export class VertualPresenceRegisterList  {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText = '';
  mainPensionerInfo: any;
  searchForm: FormGroup;

  dataSourceSub = new MatTableDataSource<any>();
  dataSourceMain = new MatTableDataSource<any>();
  tableColumnNames = [
    'sn',
    'registrationId',
    'registraionDate',
    'faceImage',
    'fingerImage1',
    'fingerImage2',
    'status',
    'stage',
    'action',
  ];
  tableColumnNamesMain = [
    'sn',
    'pensionId',
    'nameNep',
    'nameEng',
    'pensionDateNep',
    'currentPension',
    'scheme',
    'bank',
    'status',
    'stage',
    "mainOrSub",
    'action',
    
  ];
  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private dialog: MatDialog,
    private fb: FormBuilder,
    private liveAnnouncer: LiveAnnouncer,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
    private router: Router
  ) {
    this.searchForm = this.fb.group({ pensionId: ['', Validators.required] });
  }

  // applyFilter(input: HTMLInputElement) {
  //   const filterValue = input.value;
  //   this.dataSourced.filter = filterValue.trim().toLowerCase();
  // }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this.liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this.liveAnnouncer.announce('Sorting cleared');
    }
  }

  ngOnInit(): void {}

  getDataForPensionId() {
    this.dataSourceMain = new MatTableDataSource<any>();
    this.dataSourceSub = new MatTableDataSource<any>();
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!pensionId) return;

    this.getMainPensionerInfo(pensionId);
  }

  private getMainPensionerInfo(pensionId: string) {
    this.isLoading = true;
    this.pensionerRegistrationService
      .getDirectSubPensioner(pensionId)
      .subscribe({
        next: (data) => {
          this.dataSourceMain = new MatTableDataSource<any>(data);
          // this.dataSourceSub = new MatTableDataSource<any>(data);
          this.isLoading = false;
        },
        error: (err) => {
          this.utilsService.handleError(err);
          this.isLoading = false;
        },
      });
  }

  loadPage() {
    const pensionId = this.searchForm.get('pensionId')?.value;
    if (!this.dataSourceMain) return;

    this.router.navigate([`/virtual-presence-registration`]);
  }

  openEdit(id: number) {}

    openSaveDialog(): void {
    this.editId = '';
    this.titleText = 'Add Vertual Registration';
    this.isEdit = false;
    this.showDialogAdd(this.editId, this.titleText, this.isEdit);
  }

  showDialogAdd(id: string, titleText: String, isEdit: boolean): void {
      const dialogRef = this.dialog.open(VertualPresenceRegister, {
        ...defaultDialogConfig,
        width: '60vw',
        data: {
          id: id,
          isEdit: isEdit,
          titleText: titleText,
        },
      });
  
      dialogRef.afterClosed().subscribe((result) => {
        if (result == 'Save') {
          // this.getAll();
        }
      });
    }
}

