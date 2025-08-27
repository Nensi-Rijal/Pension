import { Component } from '@angular/core';
import { VoucherService } from '../../../services/voucher.service';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-voucher-print',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './voucher-print.html'
})
export class VoucherPrint {
  pensionId: string = '';
  preview: any = null;
  notFound = false;

  constructor(private voucherService: VoucherService) {}

  searchVoucher() {
    if (!this.pensionId) return;
    this.voucherService.getVoucherPreview(this.pensionId).subscribe({
      next: res => { this.preview = res.data; this.notFound = false; },
      error: () => { this.preview = null; this.notFound = true; }
    });
  }

  downloadVoucher() {
    this.voucherService.downloadVoucher(this.pensionId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `voucher-${this.pensionId}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}