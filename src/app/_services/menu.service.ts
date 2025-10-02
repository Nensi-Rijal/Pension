import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAllMainMenu() {
    return this.http.get<any>(this.apiUrl + `/menu/main-menu/all`);
  }

  getAllSubMenuByMain(menuMainId: number) {
    return this.http.get<any>(
      this.apiUrl + `/menu/sub-menu/filter-by-main?menuMainId=${menuMainId}`
    );
  }

  getButtonMenuForRole(roleId: number, menuSubId: number) {
    return this.http.get<any>(
      this.apiUrl +
        `/menu/button-menu/for-role?roleId=${roleId}&menuSubId=${menuSubId}`
    );
  }

  getMyMenuDetails() {
    return this.http.get<any>(this.apiUrl + `/menu/full-menu-details`);
  }

  saveRoleMenuMapping(data: any) {
    return this.http.post<any>(this.apiUrl + `/menu/role-menu-mapping`, data);
  }
}
