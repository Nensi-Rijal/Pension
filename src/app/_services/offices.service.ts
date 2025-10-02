import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { officeData, OfficeTypes } from './interfaces';

@Injectable({
  providedIn: 'root',
})
export class OfficeService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getOfficeTypes(): Observable<OfficeTypes[]> {
    return this.http.get<OfficeTypes[]>(`${this.apiUrl}/offices/office-types`);
  }

  getMainBanks(): Observable<OfficeTypes[]> {
    return this.http.get<OfficeTypes[]>(`${this.apiUrl}/offices/main-banks`);
  }

  getActiveOfficeSummariesByType(type: number) {
    return this.http.get<any>(
      this.apiUrl + `/offices/active/summaries?type=${type}`
    );
  }

  createOffice(formData: officeData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/offices`, formData);
  }

  getallOfficeData(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/offices/all/details`);
  }

  updateOffice(id: number, formData: officeData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/offices/${id}`, formData);
  }

  getOfficeById(id: number) {
    return this.http.get<any>(this.apiUrl + `/offices/${id}`);
  }
}
