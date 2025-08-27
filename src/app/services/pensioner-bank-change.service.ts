import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PensionerBankChangeService {
  constructor(private http: HttpClient) {}

  searchPensioner(pensionId: string): Observable<any> {
    return this.http.get<any>(`/api/pensioner-bank-change/search?pensionId=${encodeURIComponent(pensionId)}`);
  }

  changeBank(payload: { pensionId: string, newBankName: string, newBranchName: string }): Observable<any> {
    return this.http.post<any>(`/api/pensioner-bank-change/change`, payload);
  }
}