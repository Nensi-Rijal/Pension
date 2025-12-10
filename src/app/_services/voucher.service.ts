import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class VoucherService {
  private baseUrl = environment.apiUrl + '/voucher-transactions';

  constructor(private http: HttpClient) {}

  getVoucherTaxAmount(subPNo: string, amount: number) {
    const data = { pensionSubPNo: subPNo, amount: amount };
    return this.http.post<any>(this.baseUrl + `/voucher-tax-calculation`, data);
  }

  getApprovalPendingVouchers() {
    return this.http.get<any>(this.baseUrl + `/approval-pending-vouchers`);
  }

  backwardToDtco(id: number) {
    return this.http.get<any>(this.baseUrl + `/${id}/backward-to-dtco`);
  }

  deleteVoucherTransaction(id: number) {
    return this.http.get<any>(this.baseUrl + `/${id}/delete`);
  }

  voidVoucherTransaction(id: number) {
    return this.http.get<any>(this.baseUrl + `/${id}/void`);
  }

  getVoucherInfoById(id: number) {
    return this.http.get<any>(this.baseUrl + `/${id}`);
  }

  // Adjustments
  getAdjustmentTransactionsForPensioner(subPNo: string) {
    return this.http.get<any>(this.baseUrl + `/adjustments?subPNo=${subPNo}`);
  }

  saveAdjustmentVoucherTransaction(data: any) {
    return this.http.post<any>(this.baseUrl + `/adjustments/save`, data);
  }

  calculateAdjustment(payload: any) {
    return this.http.post<any>(`${this.baseUrl}/adjustments/calculation`, payload);
  }

  // Monthly Pension
  getMonthlyVoucherTransactions() {
    return this.http.get<any>(this.baseUrl + `/monthly/all`);
  }

  getMonthlyVoucherById(id: number) {
    return this.http.get<any>(this.baseUrl + `/monthly/${id}`);
  }

  finalizeMonthlyVoucher(id: number) {
    return this.http.get<any>(this.baseUrl + `/monthly/${id}/finalize`);
  }

  getMonthlyVoucherDetailsByMaster(masterId: number) {
    return this.http.get<any>(this.baseUrl + `/monthly/${masterId}/details`);
  }

  generateMonthlyVoucher(data: any) {
    return this.http.post<any>(this.baseUrl + `/monthly`, data);
  }

  // Payment Voucher
  getPaymentVoucherTransactions() {
    return this.http.get<any>(this.baseUrl + `/payments/all`);
  }

  getPaymentTransactionById(id: number) {
    return this.http.get<any>(this.baseUrl + `/payments/${id}`);
  }

  getPaymentDetailsByMaster(id: number) {
    return this.http.get<any>(this.baseUrl + `/payments/${id}/details`);
  }

  savePayment(data: any) {
    return this.http.post<any>(this.baseUrl + `/payments`, data);
  }

  getPayableAmountInfo(data: any) {
    return this.http.post<any>(this.baseUrl + `/payable-amount-info`, data);
  }
}
