import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface BankBranch {
  id: number;
  code: string;
  name: string;
  bankCode: string;
  bankName: string;
  districtCode: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class BankBranchService {
  private baseUrl = '/api/bank-branches';

  constructor(private http: HttpClient) {}

  getBranches(): Observable<BankBranch[]> {
    return this.http.get<any>(this.baseUrl).pipe(map((resp: any) => resp.data));
  }

  addBranch(branch: Partial<BankBranch>): Observable<BankBranch> {
    return this.http.post<any>(this.baseUrl, branch).pipe(map((resp: any) => resp.data));
  }

  updateBranch(id: number, branch: Partial<BankBranch>): Observable<BankBranch> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, branch).pipe(map((resp: any) => resp.data));
  }

  deleteBranch(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }
}