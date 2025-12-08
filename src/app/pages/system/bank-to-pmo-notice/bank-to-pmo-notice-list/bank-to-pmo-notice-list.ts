import { Component, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { BankToPmoNoticeService } from '../../../../_services/bank-to-pmo-notice.service';
import { UtilsService } from '../../../../_services/utils.service';

@Component({
  selector: 'app-bank-to-pmo-notice-list',
  imports: [SharedModule],
  templateUrl: './bank-to-pmo-notice-list.html',
  styleUrl: './bank-to-pmo-notice-list.css',
})
export class BankToPmoNoticeList {
  isLoading = false;

  dataSourceSub = new MatTableDataSource<any>();
  tableColumnNames = ['sn', 'noticeDate', 'bank', 'pensionId', 'pensionerName', 'description'];
  @ViewChild(MatSort)
  sort: MatSort = new MatSort();

  constructor(
    private liveAnnouncer: LiveAnnouncer,
    private bankToPmoNoticeService: BankToPmoNoticeService,
    private utilsService: UtilsService,
  ) {}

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

  ngOnInit(): void {
    this.getActiveBankToPmoNotice();
  }

  private getActiveBankToPmoNotice() {
    this.isLoading = true;
    this.bankToPmoNoticeService.getActiveBankToPmoNotices().subscribe({
      next: (data) => {
        this.dataSourceSub = new MatTableDataSource<any>(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
}
