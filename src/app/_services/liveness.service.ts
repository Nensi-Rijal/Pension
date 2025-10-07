import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UploadImageResponse {
  sessionId: string;
  message: string;
  success: boolean;
}

export interface LivenessVerificationResponse {
  isLive: boolean;
  facesMatch: boolean;
  confidence: number;
  message: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class LivenessService {
  private apiUrl = environment.apiUrl + '/liveness';
  constructor(private http: HttpClient) {}

  uploadReferenceImage(file: File): Observable<UploadImageResponse> {
    const formData = new FormData();
    formData.append('image', file);

    return this.http.post<UploadImageResponse>(
      `${this.apiUrl}/upload-image`,
      formData
    );
  }

  verifyLiveness(
    sessionId: string,
    videoFrameBase64: string
  ): Observable<LivenessVerificationResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = {
      sessionId: sessionId,
      videoFrameBase64: videoFrameBase64,
    };

    return this.http.post<LivenessVerificationResponse>(
      `${this.apiUrl}/verify`,
      body,
      { headers }
    );
  }

  checkHealth(): Observable<string> {
    return this.http.get(`${this.apiUrl}/health`, { responseType: 'text' });
  }

  createLivenessSession(): Observable<{ sessionId: string; message: string }> {
    return this.http.post<{ sessionId: string; message: string }>(
      `${this.apiUrl}/create-liveness-session`,
      {}
    );
  }

  getLivenessResults(sessionId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/liveness-results/${sessionId}`);
  }

  verifyWithLiveness(
    livenessSessionId: string,
    referenceSessionId: string
  ): Observable<LivenessVerificationResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = {
      livenessSessionId: livenessSessionId,
      referenceSessionId: referenceSessionId,
    };

    return this.http.post<LivenessVerificationResponse>(
      `${this.apiUrl}/verify-with-liveness`,
      body,
      { headers }
    );
  }
}
