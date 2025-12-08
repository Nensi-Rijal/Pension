import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../_services/utils.service';
import { NgxJsonViewerModule } from 'ngx-json-viewer';

@Component({
  selector: 'app-search-with-pis-pid',
  imports: [SharedModule, NgxJsonViewerModule],
  templateUrl: './search-with-pis-pid.html',
  styleUrl: './search-with-pis-pid.css',
})
export class SearchWithPisPid {
  isLoading = false;
  searchInfo: any;
  searchForm: FormGroup;

  searchTypes = [
    { id: 1, name: 'NID' },
    { id: 2, name: 'PIS' },
  ];

  constructor(
    private fb: FormBuilder,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
  ) {
    this.searchForm = this.fb.group({
      searchTypeId: [null, Validators.required],
      id: ['', Validators.required],
    });
  }

  getData() {
    const searchTypeId = this.searchForm.get('searchTypeId')?.value;
    const id = this.searchForm.get('id')?.value;

    if (searchTypeId == 1) this.searchWithPid(id);
    else this.searchWithPis(id);
  }

  private searchWithPid(pid: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.searchWithPIDNumberRaw(pid).subscribe({
      next: (data) => {
        this.searchInfo = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private searchWithPis(pis: string) {
    this.isLoading = true;
    this.pensionerRegistrationService.searchWithPisNumberRaw(pis).subscribe({
      next: (data) => {
        this.searchInfo = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
