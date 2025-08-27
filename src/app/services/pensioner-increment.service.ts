import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PensionerIncrement {
  id: number;
  typeCode: string;
  categoryCode: string;
  level: string;
  schemeCode: string;
  incrementDate: string;
  postCode: string;
  amount: number;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class PensionerIncrementService {
  private baseUrl = '/api/pensioner-increments';

  constructor(private http: HttpClient) {}

  getIncrements(): Observable<PensionerIncrement[]> {
    return this.http.get<any>(this.baseUrl).pipe(map(response => response.data));
  }

  addIncrement(data: Partial<PensionerIncrement>): Observable<PensionerIncrement> {
    return this.http.post<any>(this.baseUrl, data).pipe(map(response => response.data));
  }

  updateIncrement(id: number, data: Partial<PensionerIncrement>): Observable<PensionerIncrement> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, data).pipe(map(response => response.data));
  }

  deleteIncrement(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`).pipe(map(response => response.data));
  }
}