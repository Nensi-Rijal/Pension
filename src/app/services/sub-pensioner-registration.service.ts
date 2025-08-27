import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SubPensionerRegistrationService {
  constructor(private http: HttpClient) {}

  getDistricts(): Observable<any> {
    return this.http.get('/api/system-users/districts');
  }

  getBanks(): Observable<any> {
    return this.http.get('/api/system-users/banks');
  }

  getBankBranches(bankCode: string): Observable<any> {
    return this.http.get(`/api/system-users/bank-branches?bankCode=${bankCode}`);
  }

  getMainPensionerById(pensionId: string): Observable<any> {
    return this.http.get(`/api/pensioners/main/${pensionId}`);
  }

  getNextSubPensionerId(): Observable<any> {
  return this.http.get('/api/pensioners/sub/next-id');
}

  registerSubPensioner(payload: any): Observable<any> {
    return this.http.post('/api/pensioners/sub/register', payload);
  }

  downloadVoucher(subPensionId: string): Observable<Blob> {
    return this.http.get(`/api/voucher/sub/${subPensionId}`, { responseType: 'blob' });
  }
}