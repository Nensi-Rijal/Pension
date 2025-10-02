import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PensionerSchemeService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllPensionerSchemeDetails() {
    return this.http.get<any>(this.apiUrl + `/pensioner-schemes/all/details`);
  }

  getActiveSummariesByType(ptCode: string) {
    return this.http.get<any>(
      this.apiUrl + `/pensioner-schemes/active/summaries`
    );
  }

  getActiveSummariesByTypeAdditional(ptCode: string) {
    return this.http.get<any>(
      this.apiUrl + `/pensioner-schemes/active/summaries?ptCode=${ptCode}`
    );
  }

    getActiveSummariesByShowType(showType: string) {
    return this.http.get<any>(
      this.apiUrl + `/pensioner-schemes/active/summaries/by-show-type?showType=${showType}`
    );
  }

  getPensionerSchemeById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-schemes/${id}`);
  }

  addPensionerScheme(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-schemes`, data);
  }

  updatePensionerScheme(id: number, data: any) {
    return this.http.put<any>(this.apiUrl + `/pensioner-schemes/${id}`, data);
  }
}
