import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PensionerCategory {
  id: number;
  typeCode: string;
  categoryNep: string;
  categoryEng: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class PensionerCategoryService {
  private baseUrl = '/api/pensioner-categories';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<PensionerCategory[]> {
    return this.http.get<any>(this.baseUrl).pipe(map(res => res.data));
  }

  getCategoriesByType(typeCode: string): Observable<PensionerCategory[]> {
    return this.http.get<any>(`${this.baseUrl}/by-type?typeCode=${typeCode}`).pipe(map(res => res.data));
  }

  addCategory(category: Partial<PensionerCategory>): Observable<PensionerCategory> {
    return this.http.post<any>(this.baseUrl, category).pipe(map(res => res.data));
  }

  updateCategory(id: number, category: Partial<PensionerCategory>): Observable<PensionerCategory> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, category).pipe(map(res => res.data));
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`).pipe(map(res => res.data));
  }
}