import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ForwardService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getForwardedDataCount() {
    return this.http.get<any>(this.apiUrl + `/forwarded-data/forwarded-data-count`);
  }

  getUsersByRole(role: string) {
    return this.http.get<any>(this.apiUrl + `/users/active/by-role?role=${role}`);
  }

  saveForward(data: any) {
    return this.http.post<any>(this.apiUrl + `/forwarded-data/forward`, data);
  }

  saveBackward(data: any) {
    return this.http.post<any>(this.apiUrl + `/forwarded-data/backward`, data);
  }

  approve(data: any) {
    return this.http.post<any>(this.apiUrl + `/forwarded-data/approve`, data);
  }
}
