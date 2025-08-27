import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PensionerRegistrationService {
  constructor(private http: HttpClient) {}

  getNextPensionId(): Observable<any> {
    return this.http.get('/api/pensioners/main/next-pension-id');
  }

  getDistricts(): Observable<any> {
    return this.http.get('/api/system-users/districts');
  }

  getBanks(): Observable<any> {
    return this.http.get('/api/system-users/banks');
  }

  getBankBranches(bankCode: string): Observable<any> {
    return this.http.get(`/api/system-users/bank-branches?bankCode=${bankCode}`);
  }

  registerPensioner(formData: FormData): Observable<any> {
    return this.http.post('/api/pensioners/main/register', formData);
  }

  getMainPensionerById(pensionId: string): Observable<any> {
    return this.http.get(`/api/pensioners/main/${pensionId}`);
  }

  downloadVoucher(pensionId: string): Observable<Blob> {
    return this.http.get(`/api/voucher/main/${pensionId}`, { responseType: 'blob' });
  }
}