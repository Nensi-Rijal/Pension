import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CommonService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getActiveRoles() {
    return this.http.get<any>(this.apiUrl + `/common/roles/active`);
  }

  getActiveRolesByUserGroup(userGroupId: number) {
    return this.http.get<any>(
      this.apiUrl + `/common/roles/active?groupId=${userGroupId}`
    );
  }

  getAllProvince() {
    return this.http.get<any>(this.apiUrl + `/common/province/all`);
  }

  getDistrictList() {
    return this.http.get<any>(`${this.apiUrl}/common/district/all`);
  }

  getDistrictsByProvince(provinceCode: string) {
    return this.http.get<any>(
      this.apiUrl + `/common/district/filter?provinceCode=${provinceCode}`
    );
  }

  getPalikaByDistrict(districtCode: string) {
    return this.http.get<any>(
      this.apiUrl + `/common/palika/filter?districtCode=${districtCode}`
    );
  }

  getStatusList() {
    return this.http.get(`${this.apiUrl}/common/status/all`);
  }

  getActiveUserGroup() {
    return this.http.get(`${this.apiUrl}/common/user-groups/active`);
  }

  getActivePensionerTypes() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-types/active`);
  }

  getActivePensionerCategoriesByType(ptCode: string) {
    return this.http.get<any>(
      this.apiUrl +
        `/common/pensioner-categories/active-by-type?ptCode=${ptCode}`
    );
  }

  getAllGenders() {
    return this.http.get<any>(this.apiUrl + `/common/genders/all`);
  }
}
