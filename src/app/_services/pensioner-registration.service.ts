import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PensionerRegistrationService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  hasPermissionOverPensioner(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/has-permission-over-pensioner?subPNo=${subPNo}`);
  }

  getActivePensioners() {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/active`);
  }

  getPensionerById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/${id}`);
  }

  // getAllMainPensioners() {
  //   return this.http.get<any>(this.apiUrl + `/pensioner-registration/main/all`);
  // }

  searchWithPisNumber(pisNo: string) {
    var data = { pisNo: pisNo };
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/search-with-pis-number`, data);
  }

  searchWithPIDNumber(pidNo: string) {
    var data = { pidNo: pidNo };
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/search-with-pid-number`, data);
  }

  searchWithPisNumberRaw(pisNo: string) {
    var data = { pisNo: pisNo };
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/search-with-pis-number-raw`, data);
  }

  searchWithPIDNumberRaw(pidNo: string) {
    var data = { pidNo: pidNo };
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/search-with-pid-number-raw`, data);
  }

  saveMainPensioner(data: any): Observable<any> {
    return this.http.post(this.apiUrl + '/pensioner-registration/main/save', data);
  }

  getMainPensionerByPensionId(pNo: string): Observable<any> {
    return this.http.get(this.apiUrl + `/pensioner-registration/main/${pNo}`);
  }

  saveSubPensioner(data: any): Observable<any> {
    return this.http.post(this.apiUrl + '/pensioner-registration/sub/save', data);
  }

  getSubPensionersByPensionNo(pensionNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/sub/all?pensionNo=${pensionNo}`);
  }

  saveDirectSubPensioner(data: any): Observable<any> {
    return this.http.post(this.apiUrl + '/pensioner-registration/sub/direct/save', data);
  }

  getDirectSubPensioner(pNo: string): Observable<any> {
    return this.http.get(this.apiUrl + `/pensioner-registration/sub/direct/${pNo}`);
  }

  getPensionerInfoBySubPNo(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/pensioner-info?subPNo=${subPNo}`);
  }

  getVirtualPresenceDataBySubPNo(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/virtual-presence?subPNo=${subPNo}`);
  }

  addVirtualPresence(file: File, data: any) {
    const formData: FormData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    formData.append('faceImage', file);

    return this.http.post<any>(this.apiUrl + `/pensioner-registration/virtual-presence`, formData);
  }

  getPensionerBankAccounts(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/bank-accounts?subPNo=${subPNo}`);
  }

  getPensionerBankById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/bank-accounts/${id}`);
  }

  savePensionerBankAccount(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/bank-accounts/save`, data);
  }

  getPensionerBankTransferLogs(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/bank-transfer-logs?subPNo=${subPNo}`);
  }

  saveBankTransferLog(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/bank-transfer-logs/save`, data);
  }

  getPensionerNidAndOtherDetails(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/nid-and-other-details?subPNo=${subPNo}`);
  }

  getPensionerNidAndOtherDetailsById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/nid-and-other-details/${id}`);
  }

  savePensionerNidAndOtherDetails(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/nid-and-other-details/save`, data);
  }

  getPensionPresence(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/pension-presence?subPNo=${subPNo}`);
  }

  getPensionPresenceById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/pension-presence/${id}`);
  }

  savePensionPresence(file: File | null, data: any) {
    const formData: FormData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    if (file) formData.append('file', file);

    return this.http.post<any>(this.apiUrl + `/pensioner-registration/pension-presence/save`, formData);
  }

  getAllBlockReleaseForPensioner(subPNo: string) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/block-release?subPNo=${subPNo}`);
  }

  getPensionerBlockReleaseById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/block-release/${id}`);
  }

  savePensionerBlockRelease(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-registration/block-release/save`, data);
  }

  getEditHistory(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-registration/${id}/history`);
  }
}
