import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PensionerInfoService {
  private baseUrl = `${environment.apiUrl}/pensioner-info`;

  constructor(private http: HttpClient) {}

  getPensionerInfo(pensionerId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${pensionerId}`).pipe(map(res => res.data));
  }

  updatePensionerInfo(pensionerId: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${pensionerId}`, data).pipe(map(res => res.data));
  }

  getPensionerDocuments(pensionerId: string): Observable<any[]> {
    return this.http.get<any>(`${this.baseUrl}/${pensionerId}/documents`).pipe(map(res => res.data));
  }

  searchPensioners(field: string, text: string): Observable<any[]> {
    return this.http.get<any>(`/api/pensioners/search?field=${encodeURIComponent(field)}&text=${encodeURIComponent(text)}`).pipe(map(res => res.data));
  }
}