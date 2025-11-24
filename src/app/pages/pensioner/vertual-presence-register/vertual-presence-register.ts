import { Component, ElementRef, Inject, OnDestroy, ViewChild } from '@angular/core';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../_services/utils.service';
import { SharedModule } from '../../../shared/shared-module';
import { LivenessService } from '../../../_services/liveness.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-vertual-presence-register',
  imports: [SharedModule],
  templateUrl: './vertual-presence-register.html',
  styleUrl: './vertual-presence-register.css',
})
export class VertualPresenceRegister implements OnDestroy {
  isLoading = false;
  editId: any;
  isEdit = false;
  titleText: string = '';
  pensionSubPNo: string | null = null;
  pensionerName: string | null = null;

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  capturedFileDataUrl: string | null = null;
  capturedFile: File | null = null;
  // selectedFile: File | null = null;
  referenceSessionId: string | null = null;
  livenessSessionId: string | null = null;
  previewUrl: string | null = null;

  showCamera = false;
  showLivenessDetector = false;
  stream: MediaStream | null = null;

  uploadMessage = '';
  verificationMessage = '';
  verificationResult: any = null;

  isUploading = false;
  isVerifying = false;
  isCreatingSession = false;
  uploadSuccess = false;

  useFaceLiveness = true; // Use new Face Liveness API
  useReactComponent = true; // Enable React component (Cognito configured!)
  constructor(
    private livenessService: LivenessService,
    private dialogRef: MatDialogRef<VertualPresenceRegister>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private pensionerRegistrationService: PensionerRegistrationService,
    private utilsService: UtilsService,
  ) {
    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.pensionSubPNo = dialogData.subPNo;
    this.pensionerName = dialogData.pensionerName;
  }

  ngOnDestroy(): void {
    this.stopStream();
  }

  private stopStream() {
    this.showCamera = false;
    this.videoElement.nativeElement.srcObject = null;
    // this.capturedFileDataUrl = null;
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
  }

  saveVirtualPresence() {
    if (!this.capturedFile) return;
    const formData = {
      pensionSubPNo: this.pensionSubPNo,
      registrationDate: '',
    };

    this.isLoading = true;
    this.pensionerRegistrationService.addVirtualPresence(this.capturedFile, formData).subscribe({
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

  // onFileSelected(event: any): void {
  //   const file = event.target.files[0];
  //   if (file) {
  //     this.selectedFile = file;

  //     // Create preview
  //     const reader = new FileReader();
  //     reader.onload = (e: any) => {
  //       this.previewUrl = e.target.result;
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // }

  // uploadImage(): void {
  //   if (!this.capturedFile) {
  //     this.uploadMessage = 'Please capture your image first';
  //     return;
  //   }

  //   this.isUploading = true;
  //   this.uploadMessage = '';

  //   this.livenessService.uploadReferenceImage(this.capturedFile).subscribe({
  //     next: (response) => {
  //       this.referenceSessionId = response.sessionId;
  //       this.uploadMessage = response.message;
  //       this.uploadSuccess = response.success;
  //       this.isUploading = false;

  //       // Create liveness session after upload
  //       if (this.useFaceLiveness && response.success) {
  //         this.createLivenessSession();
  //       }
  //     },
  //     error: (error) => {
  //       this.uploadMessage = 'Error uploading image: ' + error.message;
  //       this.uploadSuccess = false;
  //       this.isUploading = false;
  //     },
  //   });
  // }

  // createLivenessSession(): void {
  //   this.isCreatingSession = true;
  //   this.uploadMessage += ' Creating liveness session...';

  //   this.livenessService.createLivenessSession().subscribe({
  //     next: (response) => {
  //       this.livenessSessionId = response.sessionId;
  //       this.uploadMessage =
  //         'Ready for verification! Click "Start Camera" to begin.';
  //       this.isCreatingSession = false;
  //       console.log('Liveness session created:', this.livenessSessionId);
  //     },
  //     error: (error) => {
  //       this.uploadMessage =
  //         'Error creating liveness session: ' + error.message;
  //       this.isCreatingSession = false;
  //     },
  //   });
  // }

  async startCamera(): Promise<void> {
    // if (!this.referenceSessionId || !this.livenessSessionId) {
    //   this.verificationMessage = 'Please upload a reference image first';
    //   return;
    // }
    // // Use React component for Face Liveness if enabled
    // if (this.useReactComponent && this.livenessSessionId) {
    //   this.showLivenessDetector = true;
    //   this.verificationMessage = 'Starting liveness detection...';
    //   return;
    // }

    // Fallback to regular camera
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
      this.verificationMessage = 'Error accessing camera: ' + error;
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

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
