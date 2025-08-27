// src/app/services/district.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface District {
  id?: number;
  districtName: string;
  districtCode?: string;
  districtNameEn?: string;
  province?: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface DistrictRequest {
  name: string;
  code?: string;
  districtNameEn?: string;
  province?: string;
  description?: string;
  displayOrder?: number;
}

@Injectable({
  providedIn: 'root'
})
export class DistrictService {
  private readonly baseUrl = 'http://localhost:8085/api/master/districts';

  constructor(private http: HttpClient) {}

  getAllDistricts(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  getDistrictsWithPagination(page: number = 0, size: number = 10, search?: string): Observable<any> {
  let params = new HttpParams()
    .set('page', page.toString())
    .set('size', size.toString());
  
  if (search) {
    params = params.set('search', search);
  }
  
  return this.http.get(`${this.baseUrl}/paginated`, { params });
}

  getDistrictById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  createDistrict(district: DistrictRequest): Observable<any> {
  return this.http.post(`${this.baseUrl}`, district);
}

  updateDistrict(id: number, district: DistrictRequest): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, district);
  }

  deleteDistrict(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}