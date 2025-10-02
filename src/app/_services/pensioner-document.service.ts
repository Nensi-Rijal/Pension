import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PensionerDocumentService {
  private baseUrl = `${environment.apiUrl}/pensioner-documents`;

  constructor(private http: HttpClient) {}

  uploadDocument(
    pensionerId: string,
    file: File,
    description?: string,
    documentType?: string
  ): Observable<any> {
    const formData = new FormData();
    formData.append('pensionerId', pensionerId);
    formData.append('file', file);
    if (description) formData.append('description', description);
    if (documentType) formData.append('documentType', documentType);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

  getDocuments(pensionerId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${pensionerId}`);
  }

  downloadDocument(docId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/download/${docId}`, { responseType: 'blob' });
  }

  viewDocument(docId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/view/${docId}`, { responseType: 'blob' });
  }

  deleteDocument(docId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${docId}`);
  }
}