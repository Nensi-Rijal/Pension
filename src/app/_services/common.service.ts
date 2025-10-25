import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CommonService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getCurrentDate() {
    return this.http.get<any>(this.apiUrl + `/common/current-date`);
  }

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

  getAllPensionerTypes() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-types/all`);
  }

  getActivePensionerOtherTypes() {
    return this.http.get<any>(
      this.apiUrl + `/common/pensioner-other-type/active`
    );
  }

  getAllPensionerOtherTypes() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-other-type/all`);
  }

  getActivePensionerRelation() {
    return this.http.get<any>(
      this.apiUrl + `/common/pensioner-relation/active`
    );
  }

  getAllPensionerRelation() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-relation/all`);
  }

  getActivePensionerStatus() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-status/active`);
  }

  getAllPensionerStatus() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-status/all`);
  }

  getActivePensionCalculationType() {
    return this.http.get<any>(
      this.apiUrl + `/common/pension-calculation-type/active`
    );
  }

  getAllPensionCalculationType() {
    return this.http.get<any>(
      this.apiUrl + `/common/pension-calculation-type/all`
    );
  }

  getActivePensionerCategoriesByType(ptCode: string) {
    return this.http.get<any>(
      this.apiUrl +
        `/common/pensioner-categories/active-by-type?ptCode=${ptCode}`
    );
  }

  getAllPensionerCategories() {
    return this.http.get<any>(this.apiUrl + `/common/pensioner-categories/all`);
  }

  getAllPensionIncrement() {
    return this.http.get<any>(this.apiUrl + `/common/pension-increment/all`);
  }

  getAllGenders() {
    return this.http.get<any>(this.apiUrl + `/common/genders/all`);
  }

  getActiveDocumentTypes() {
    return this.http.get<any>(this.apiUrl + `/common/document-types/active`);
  }

  getMonthlyLastDate(date: string) {
    return this.http.get<any>(
      this.apiUrl + `/common/monthly-last-date?date=${date}`
    );
  }
}
