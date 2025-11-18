import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PensionIncrementService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any>(this.apiUrl + `/pensioner-increments`);
  }

  getById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-increments/${id}`);
  }

  addIncrement(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-increments`, data);
  }

  updateIncrement(id: number, data: any) {
    return this.http.put<any>(this.apiUrl + `/pensioner-increments/${id}`, data);
  }

  deleteIncrement(id: number) {
    return this.http.delete<any>(this.apiUrl + `/pensioner-increments/${id}`);
  }
}
