import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyDetails() {
    return this.http.get<any>(this.apiUrl + `/users/my-details`);
  }

  getAllUsers() {
    return this.http.get<any>(this.apiUrl + `/users/all/details`);
  }

  getUserById(id: number) {
    return this.http.get<any>(this.apiUrl + `/users/${id}`);
  }

  addUser(data: any) {
    return this.http.post<any>(this.apiUrl + `/users`, data);
  }

  updateUser(id: number, data: any) {
    return this.http.put<any>(this.apiUrl + `/users/${id}`, data);
  }

  updateUserRole(data: any) {
    return this.http.post<any>(this.apiUrl + `/users/update-user-role`, data);
  }

  updatePassword(data: any) {
    return this.http.post<any>(this.apiUrl + `/users/change-password`, data);
  }

  getAssignedRole(id: number) {
    return this.http.get<any>(this.apiUrl + `/users/${id}/assigned-roles`);
  }

  resetPassword(data: any) {
    return this.http.post<any>(this.apiUrl + `/users/reset-password`, data);
  }
}
