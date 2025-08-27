import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Bank {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class BankService {
  private baseUrl = '/api/banks';

  constructor(private http: HttpClient) {}

  getBanks(): Observable<Bank[]> {
    return this.http.get<any>(this.baseUrl).pipe(
      // If using ResponseUtils, map to .data
      map((resp: any) => resp.data)
    );
  }

  addBank(bank: Partial<Bank>): Observable<Bank> {
    return this.http.post<any>(this.baseUrl, bank).pipe(map((resp: any) => resp.data));
  }

  updateBank(id: number, bank: Partial<Bank>): Observable<Bank> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, bank).pipe(map((resp: any) => resp.data));
  }

  deleteBank(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }
}