import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class BankToPmoNoticeService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getActiveBankToPmoNotices() {
    return this.http.get<any>(this.apiUrl + `/bank-to-pmo-notices`);
  }

  saveBankToPmoNotice(data: any) {
    return this.http.post<any>(this.apiUrl + `/bank-to-pmo-notices`, data);
  }
}
