import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PensionerLevelService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllPensionerLevelDetails() {
    return this.http.get<any>(this.apiUrl + `/pensioner-levels/all/details`);
  }

  getActiveSummariesByType(ptCode: string) {
    return this.http.get<any>(
      this.apiUrl + `/pensioner-levels/active/summaries?ptCode=${ptCode}`
    );
  }

  getPensionerLevelById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-levels/${id}`);
  }

  addPensionerLevel(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-levels`, data);
  }

  updatePensionerLevel(id: number, data: any) {
    return this.http.put<any>(this.apiUrl + `/pensioner-levels/${id}`, data);
  }
}
