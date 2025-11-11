import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAllMaster() {
    return this.http.get<any>(this.apiUrl + `/pension-payments/list/all`);
  }

  getMasterById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pension-payments/${id}`);
  }

  getDetailsByMaster(masterId: number) {
    return this.http.get<any>(this.apiUrl + `/pension-payments/${masterId}/details`);
  }

  savePayment(data: any) {
    return this.http.post<any>(this.apiUrl + `/pension-payments/save`, data);
  }
}
