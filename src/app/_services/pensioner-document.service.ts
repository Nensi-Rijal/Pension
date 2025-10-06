import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PensionerDocumentService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getDocumentsByPensioner(subPNo: string) {
    return this.http.get<any>(
      this.apiUrl + `/pensioner-documents?subPNo=${subPNo}`
    );
  }

  addPensionerDocument(file: File, documentData: any) {
    const formData: FormData = new FormData();
    Object.keys(documentData).forEach((key) => {
      formData.append(key, documentData[key]);
    });
    formData.append('file', file);

    return this.http.post<any>(this.apiUrl + `/pensioner-documents`, formData);
  }

  downloadCaseDocument(id: number): Observable<Blob> {
    return this.http.get(this.apiUrl + `/pensioner-documents/${id}/view`, {
      responseType: 'blob',
    });
  }
}
