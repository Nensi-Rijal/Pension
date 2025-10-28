import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  reportTypes = [
    {
      value: 'pdf',
      name: 'pdf',
    },
    {
      value: 'xlsx',
      name: 'xlsx',
    },

    {
      value: 'docx',
      name: 'docx',
    },
  ];

  getReport(data: any): Observable<Blob> {
    return this.http.post(this.apiUrl + `/reports/report`, data, { responseType: 'blob' });
  }
}
