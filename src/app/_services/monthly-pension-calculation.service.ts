import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class MonthlyPensionCalculationService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getMasterList() {
    return this.http.get<any>(this.apiUrl + `/monthly-pension-calculations`);
  }

  getMasterById(id: number) {
    return this.http.get<any>(this.apiUrl + `/monthly-pension-calculations/${id}`);
  }

  finalizeCalculation(id: number) {
    return this.http.get<any>(this.apiUrl + `/monthly-pension-calculations/${id}/finalize`);
  }

  getMonthlyPensionDetailsByMaster(masterId: number) {
    return this.http.get<any>(this.apiUrl + `/monthly-pension-calculations/${masterId}/details`);
  }

  filterDetailsByYearAndMonth(year: number, month: number) {
    return this.http.get<any>(this.apiUrl + `/monthly-pension-calculations/filter-details?year=${year}&month=${month}`);
  }

  generateMonthlyPension(data: any) {
    return this.http.post<any>(this.apiUrl + `/monthly-pension-calculations`, data);
  }
}
