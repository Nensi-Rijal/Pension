import { Injectable, EventEmitter } from '@angular/core';
import { from, Observable, Subject } from 'rxjs';
import { UtilsService } from './utils.service';

// export interface FingerprintCommand {
//   command: 'start_scan' | 'get_device_info';
// }

// export interface FingerprintResponse {
//   status: 'success' | 'error' | 'device_not_found';
//   message: string;
//   data?: any;
// }

declare var Fingerprint: any;

@Injectable({ providedIn: 'root' })
export class FingerprintService {
  private fingerprintSdk: any;
  private samplesAcquiredSubject = new Subject<any>();

  // Observable for components to subscribe to
  public samplesAcquired$ = this.samplesAcquiredSubject.asObservable();

  constructor(private utilsService: UtilsService) {
    // Initialize the SDK
    this.fingerprintSdk = new Fingerprint.WebApi();

    // Add event listeners
    this.fingerprintSdk.on('SamplesAcquired', (s: any) => {
      this.samplesAcquiredSubject.next(s);
    });
    this.fingerprintSdk.on('DeviceConnected', (e: any) => this.utilsService.openSnackBar('Fingerprint Reader connected.'));
    this.fingerprintSdk.on('DeviceDisconnected', (e: any) => this.utilsService.openSnackBar('Fingerprint Reader disconnected.'));
    this.fingerprintSdk.on('CommunicationFailed', (e: any) => this.utilsService.openSnackBar('Fingerprint Communication Failed'));
  }

  getDevices(): Observable<string[]> {
    return from(this.fingerprintSdk.enumerateDevices()) as Observable<string[]>;
  }

  startCapture(deviceId: string): Observable<void> {
    // As per the documentation (page 55), you can request the format.
    // PngImage is a good choice for sending to a web server.
    const sampleFormat = Fingerprint.SampleFormat.PngImage;
    return from(this.fingerprintSdk.startAcquisition(sampleFormat, deviceId)) as Observable<void>;
  }

  stopCapture(deviceId: string): Observable<void> {
    return from(this.fingerprintSdk.stopAcquisition(deviceId)) as Observable<void>;
  }
}
