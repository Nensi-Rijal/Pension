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
import { CommonService } from '../../../../_services/common.service';
import { OfficeTypes } from '../../../../_services/interfaces';
import { OfficeService } from '../../../../_services/offices.service';
import { UtilsService } from '../../../../_services/utils.service';
import { SharedModule } from '../../../../shared/shared-module';


@Component({
  selector: 'app-add-office',
  imports: [
    SharedModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatSelectModule,
  ],
  templateUrl: './add-office.component.html',
  styleUrl: './add-office.component.css',
})
export class AddOfficeComponent {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  officesTypes: OfficeTypes[] = [];
  availableDistricts: any[] = [];
  roleList: any[] = [];
  statusList: any;
  wardList: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddOfficeComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private officeService: OfficeService,
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      officeTypeId: ['', Validators.required],
      officeNameNep: ['', Validators.required],
      officeNameEng: ['', Validators.required],
      officeCode: ['', Validators.required],
      districtCode: ['', Validators.required],
      status: ['', Validators.required],
      remarks: [''],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.getOfficeTypes();
    this.getDistrictList();
    if (this.isEdit) {
      this.getById();
    }
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getActiveRoles(),
      this.commonService.getStatusList(),
    ]).subscribe({
      next: ([roleData, statusData]) => {
        this.roleList = roleData;
        console.log(statusData);
        this.statusList = statusData;
        console.log(this.statusList);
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
    this.officeService.getOfficeById(this.editId).subscribe({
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
    this.officeService.createOffice(this.entryForm.value).subscribe({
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
    this.officeService
      .updateOffice(this.editId, this.entryForm.value)
      .subscribe({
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

  getOfficeTypes() {
    this.officeService.getOfficeTypes().subscribe((res) => {
      this.officesTypes = res;
    });
  }

  getDistrictList() {
    this.commonService.getDistrictList().subscribe((res) => {
      this.availableDistricts = res;
    });
  }
}
