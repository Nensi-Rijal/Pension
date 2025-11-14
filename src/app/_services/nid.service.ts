import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class NidService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  verifyNin(nin: string) {
    return this.http.post<any>(this.apiUrl + '/nid/verify-nin', { nin });
  }

  getCitizenDataByNin(nin: string) {
    return this.http.post<any>(this.apiUrl + '/nid/citizen-data', { nin });
  }

  biometricAuth(data: any) {
    return this.http.post<any>(this.apiUrl + `/nid/biometric-auth`, data);
  }
}
