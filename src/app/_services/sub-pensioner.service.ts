import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SubPensionerService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getSubPensionersByPensionId(pensionId: string) {
    return this.http.get<any>(
      this.apiUrl + `/sub-pensioners?pensionId=${pensionId}`
    );
  }

  saveSubPensioner(payload: any): Observable<any> {
    return this.http.post(this.apiUrl + '/sub-pensioners/save', payload);
  }
}
