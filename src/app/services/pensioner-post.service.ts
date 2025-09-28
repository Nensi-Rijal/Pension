import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PensionerPostService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllPensionerPostDetails() {
    return this.http.get<any>(this.apiUrl + `/pensioner-posts/all/details`);
  }

  getActiveSummariesByCategoryAndLevel(pcCode: string, plCode: string) {
    return this.http.get<any>(
      this.apiUrl +
        `/pensioner-posts/active/summaries?pcCode=${pcCode}&plCode=${plCode}`
    );
  }

  getPensionerPostById(id: number) {
    return this.http.get<any>(this.apiUrl + `/pensioner-posts/${id}`);
  }

  addPensionerPost(data: any) {
    return this.http.post<any>(this.apiUrl + `/pensioner-posts`, data);
  }

  updatePensionerPost(id: number, data: any) {
    return this.http.put<any>(this.apiUrl + `/pensioner-posts/${id}`, data);
  }
}
