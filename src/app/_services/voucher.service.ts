// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class VoucherService {
//   constructor(private http: HttpClient) {}

//   /**
//    * Calculate voucher for a pensioner
//    */
//   calculateVoucher(payload: any): Observable<any> {
//     return this.http.post('/api/voucher-calc/calculate', payload);
//   }

//   /**
//    * Download voucher statement as PDF
//    */
//   getVoucherStatementPdf(voucherId: number): Observable<Blob> {
//     return this.http.get(`/api/voucher/statement/${voucherId}`, { responseType: 'blob' });
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class VoucherService {
  private baseUrl = environment.apiUrl + '/voucher-transactions';

  constructor(private http: HttpClient) {}

  getTransactionsForPensioner(subPNo: string) {
    return this.http.get<any>(this.baseUrl + `/by-pensioner?subPNo=${subPNo}`);
  }

  saveTransaction(data: any) {
    return this.http.post<any>(this.baseUrl + `/save`, data);
  }

  calculateVoucher(payload: any) {
    return this.http.post<any>(`${this.baseUrl}/pension-calculation`, payload);
  }

  getVoucherPreview(pensionId: string) {
    return this.http.get<any>(`${this.baseUrl}/statement/main/${pensionId}`);
  }

  downloadVoucher(pensionId: string) {
    return this.http.get(`${this.baseUrl}/main/${pensionId}`, {
      responseType: 'blob',
    });
  }

  getVoucherStatementPdf(voucherId: string): Observable<Blob> {
    return this.http.get(`/api/vouchers/${encodeURIComponent(voucherId)}/statement/pdf`, {
      responseType: 'blob',
    });
  }
}
