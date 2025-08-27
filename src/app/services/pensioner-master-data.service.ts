import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PensionerType { id: number; code: string; label: string; }
export interface PensionerCategory { id: number; typeCode: string; categoryNep: string; categoryEng: string; }
export interface PensionerScheme { id: number; code: string; label: string; }
export interface PensionerPost { id: number; code: string; label: string; }
export interface PensionLevel { id: number; code: string; name: string; }
export interface PensionAgeBracket { id: number; ageFrom: number; ageTo: number; label: string; extraAmount: number; }
export interface PensionTaxRate { id: number; year: number; rate: number; }

@Injectable({ providedIn: 'root' })
export class PensionerMasterDataService {
  private baseUrl = '/api/pensioner-master';

  constructor(private http: HttpClient) {}

  getTypes(): Observable<PensionerType[]> {
    return this.http.get<any>(`${this.baseUrl}/types`).pipe(map(res => res.data));
  }
  getCategories(): Observable<PensionerCategory[]> {
    return this.http.get<any>(`${this.baseUrl}/categories`).pipe(map(res => res.data));
  }
  getSchemes(): Observable<PensionerScheme[]> {
    return this.http.get<any>(`${this.baseUrl}/schemes`).pipe(map(res => res.data));
  }
  getPosts(): Observable<PensionerPost[]> {
    return this.http.get<any>(`${this.baseUrl}/posts`).pipe(map(res => res.data));
  }
  getLevels(): Observable<PensionLevel[]> {
    return this.http.get<any>(`${this.baseUrl}/levels`).pipe(map(res => res.data));
  }
  getAgeBrackets(): Observable<PensionAgeBracket[]> {
    return this.http.get<any>(`${this.baseUrl}/age-brackets`).pipe(map(res => res.data));
  }
  getTaxRates(): Observable<PensionTaxRate[]> {
    return this.http.get<any>(`${this.baseUrl}/tax-rates`).pipe(map(res => res.data));
  }
}