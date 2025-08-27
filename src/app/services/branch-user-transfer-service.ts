// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class BranchUserTransferService {
//   private apiUrl = '/api/branch-user-transfer';

//   constructor(private http: HttpClient) {}

//   getBranches(): Observable<any[]> {
//     return this.http.get<any[]>('/api/branches');
//   }

//   getEmployeeByNo(employeeNo: string): Observable<any> {
//     return this.http.get<any>(`/api/employees/${employeeNo}`);
//   }

//   transferUser(payload: {
//     employeeNo: string;
//     newBranchId: number;
//     transferredBy: string;
//     remarks?: string;
//   }): Observable<any> {
//     return this.http.post(this.apiUrl, payload, { responseType: 'text' });
//   }

//   removePassword(employeeNo: string): Observable<any> {
//     return this.http.post(`/api/employees/${employeeNo}/remove-password`, {});
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Branch {
  id: number;
  code: string;
  name: string;
}

export interface EmployeeInfo {
  employeeNo: string;
  name: string;
  designation: string;
  currentBranchId: number;
  currentBranchName: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class BranchUserTransferService {
  private apiUrl = '/api/branch-user-transfer';

  constructor(private http: HttpClient) {}

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>('/api/branches');
  }

  getEmployeeByNo(employeeNo: string): Observable<EmployeeInfo> {
    return this.http.get<EmployeeInfo>(`/api/employees/${employeeNo}`);
  }

  transferUser(payload: {
    employeeNo: string;
    newBranchId: number;
    transferredBy: string;
    remarks?: string;
  }): Observable<string> {
    return this.http.post(this.apiUrl, payload, { responseType: 'text' });
  }

  removePassword(employeeNo: string): Observable<any> {
    return this.http.post(`/api/employees/${employeeNo}/remove-password`, {});
  }
}