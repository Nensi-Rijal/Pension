import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin, Subscription } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';
import { FingerprintService } from '../../../../_services/fingerprint.service';
import { NidService } from '../../../../_services/nid.service';

@Component({
  selector: 'app-add-pensioner-presence-live',
  imports: [SharedModule],
  templateUrl: './add-pensioner-presence-live.html',
  styleUrl: './add-pensioner-presence-live.css',
})
export class AddPensionerPresenceLive implements OnInit, OnDestroy {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  statusList: any;
  subPNo: string | null = null;
  nameNep: string | null = null;
  pensionerInfo: any;

  // fingerprint
  devices: any[] = [];
  selectedDevice: string | null = null;
  selectedFingerPosition: string | null = null;
  isCapturing = false;
  private samplesSubscription: Subscription | null = null;
  fingerprintData: any;
  fingerprintImageUrl: any;
  isFinngerprintVarified = false;

  fingerPositions = [
    { name: 'LEFT_THUMB', value: 'LEFT_THUMB' },
    { name: 'LEFT_INDEX', value: 'LEFT_INDEX' },
    { name: 'LEFT_MIDDLE', value: 'LEFT_MIDDLE' },
    { name: 'LEFT_RING', value: 'LEFT_RING' },
    { name: 'LEFT_LITTLE', value: 'LEFT_LITTLE' },
    { name: 'RIGHT_THUMB', value: 'RIGHT_THUMB' },
    { name: 'RIGHT_INDEX', value: 'RIGHT_INDEX' },
    { name: 'RIGHT_MIDDLE', value: 'RIGHT_MIDDLE' },
    { name: 'RIGHT_RING', value: 'RIGHT_RING' },
    { name: 'RIGHT_LITTLE', value: 'RIGHT_LITTLE' },
  ];

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  capturedFileDataUrl: string | null = null;
  capturedFile: File | null = null;
  showCamera = false;
  stream: MediaStream | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddPensionerPresenceLive>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private commonService: CommonService,
    private pensionerRegistrationService: PensionerRegistrationService,
    private nidService: NidService,
    private fingerprintService: FingerprintService,
    public utilsService: UtilsService,
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      presentDate: ['', Validators.required],
      presentDateEng: [''],
      nid: [''],
      remarks: [''],
      status: [1, Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.nameNep = dialogData.nameNep;
    this.entryForm.get('nid')?.setValue(dialogData.nationalId);
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
  }

  ngOnInit(): void {
    this.loadInitialData();
    if (this.isEdit) {
      this.getById();
    } else {
      this.entryForm.get('presentDate')?.setValue(sessionStorage.getItem('CURRENT_DATE_NEP'));
    }

    // fingerprint setup
    this.fingerprintService.getDevices().subscribe((devices) => {
      this.devices = [];
      devices.forEach((x) => {
        this.devices.push({ device: x });
      });

      if (devices.length > 0) this.selectedDevice = devices[0];
    });

    this.samplesSubscription = this.fingerprintService.samplesAcquired$.subscribe((sample) => {
      this.handleSample(sample);
    });
  }

  ngOnDestroy(): void {
    this.stopStream();
    if (this.samplesSubscription) {
      this.samplesSubscription.unsubscribe();
    }
  }

  onDeviceChange(event: any): void {
    console.log('device: ', event);
    this.selectedDevice = event.device;
  }

  onPositionChange(event: any): void {
    this.selectedFingerPosition = event.value;
    this.isFinngerprintVarified = false;
  }

  startScanning(): void {
    if (!this.selectedDevice) {
      this.utilsService.openSnackBar('No device selected.');
      return;
    }
    this.utilsService.openSnackBar('Starting capture...');
    this.isCapturing = true;
    this.fingerprintService.startCapture(this.selectedDevice).subscribe({
      next: () => this.utilsService.openSnackBar('Capture started. Please scan your finger.'),
      error: (err) => {
        this.utilsService.openSnackBar(`Error starting capture: ${err.message}`);
        this.isCapturing = false;
      },
    });
  }

  stopScanning(): void {
    if (!this.selectedDevice) {
      this.utilsService.openSnackBar('No device selected.');
      return;
    }
    this.utilsService.openSnackBar('Stopping capture...');
    this.isCapturing = false;
    this.fingerprintService.stopCapture(this.selectedDevice).subscribe({
      next: () => this.utilsService.openSnackBar('Capture stopped.'),
      error: (err) => this.utilsService.openSnackBar(`Error stopping capture: ${err.message}`),
    });
  }

  private handleSample(sample: any): void {
    this.utilsService.openSnackBar('Sample acquired!');
    // The sample object contains the fingerprint data.
    // The format depends on what you requested in startCapture.
    const samplesArray = JSON.parse(sample.samples);
    const base64UrlData = samplesArray[0]; // Base64URL encoded PNG image
    const base64Data = base64UrlData.replace(/-/g, '+').replace(/_/g, '/');
    const padding = '='.repeat((4 - (base64Data.length % 4)) % 4);
    const paddedBase64Data = base64Data + padding;
    this.fingerprintData = paddedBase64Data;

    this.fingerprintImageUrl = `data:image/png;base64,${this.fingerprintData}`;
  }

  private stopStream() {
    this.showCamera = false;
    this.videoElement.nativeElement.srcObject = null;
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
  }

  public verifyFingerprintOnBackend(): void {
    if (!this.fingerprintData) return;
    // '029-270-280-0'
    const nid = this.entryForm.get('nid')?.value;
    const data = { nin: nid, fingerprintPosition: this.selectedFingerPosition, imageData: this.fingerprintData };

    this.isLoading = true;
    this.nidService.biometricAuth(data).subscribe({
      next: (data) => {
        if (data.result == 'HIT') {
          this.isFinngerprintVarified = true;
          this.utilsService.openSnackBar('Fingerprint Verified');
        } else {
          this.utilsService.openSnackBar('Fingerprint Not Verified');
        }
        // this.utilsService.openSnackBar('Fingerprint Verification Result: ' + data.result);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }
  // Fingerprint specifics ends

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([
      this.commonService.getStatusList(),
      this.pensionerRegistrationService.getPensionerInfoBySubPNo(this.subPNo!),
    ]).subscribe({
      next: ([statusData, pensionerData]) => {
        this.statusList = statusData;
        this.pensionerInfo = pensionerData[0];
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getById() {
    this.isLoading = true;
    this.pensionerRegistrationService.getPensionPresenceById(this.editId).subscribe({
      next: (data) => {
        this.utilsService.patchFormValues(this.entryForm, data);
        this.capturedFileDataUrl = 'data:image/png;base64,' + data.fileData;
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  async startCamera(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
      });
      this.showCamera = true;

      // Wait for view to update
      setTimeout(() => {
        if (this.videoElement) {
          this.videoElement.nativeElement.srcObject = this.stream;
        }
      }, 100);
    } catch (error) {
      this.utilsService.openSnackBar('Error accessing camera: ' + error);
    }
  }

  captureImage(): void {
    if (!this.stream) return;

    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;
    const context = canvas.getContext('2d');
    if (!context) return;

    // canvas.width = video.videoWidth;
    // canvas.height = video.videoHeight;
    canvas.width = 320;
    canvas.height = 240;

    // Draw the current video frame to the canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // image data as a Base64 string
    this.capturedFileDataUrl = canvas.toDataURL('image/png');

    const blob = this.dataURItoBlob(this.capturedFileDataUrl, 'image/png');
    this.capturedFile = new File([blob], `capture_${Date.now()}.png`, {
      type: 'image/png',
    });

    this.stopStream();
  }

  private dataURItoBlob(dataURI: string, mimeType: string): Blob {
    const byteString = atob(dataURI.split(',')[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], { type: mimeType });
  }

  save() {
    // if (!this.capturedFile) return;
    const presentDate = this.entryForm.get('presentDate')?.value;
    const presentDateEng = this.utilsService.convertNepaliToEnglishDate(presentDate);
    this.entryForm.get('presentDateEng')?.setValue(presentDateEng);

    this.isLoading = true;
    this.pensionerRegistrationService.savePensionPresence(null, this.entryForm.value).subscribe({
      next: (data) => {
        this.utilsService.openSnackBar(data.message);
        this.isLoading = false;
        this.dialogRef.close('Save');
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  // update() {
  //   this.isLoading = true;
  //   this.officeService
  //     .updateOffice(this.editId, this.entryForm.value)
  //     .subscribe({
  //       next: (data) => {
  //         this.utilsService.openSnackBar(data.message);
  //         this.isLoading = false;
  //         this.dialogRef.close('Save');
  //       },
  //       error: (err) => {
  //         this.utilsService.handleError(err);
  //         this.isLoading = false;
  //       },
  //     });
  // }

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
