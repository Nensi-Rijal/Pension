import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PensionerRegistrationService } from '../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../_services/utils.service';
import { SharedModule } from '../../../shared/shared-module';
import { LivenessService } from '../../../_services/liveness.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-vertual-presence-register',
  imports: [SharedModule],
  templateUrl: './vertual-presence-register.html',
  styleUrl: './vertual-presence-register.css'
})
export class VertualPresenceRegister {

  isLoading = false;
  editId: any;
  isEdit = false;
  titleText: string = '';

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  selectedFile: File | null = null;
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
constructor(private livenessService: LivenessService,
  private dialogRef: MatDialogRef<VertualPresenceRegister>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
) {
    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
   
}
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  uploadImage(): void {
    if (!this.selectedFile) {
      this.uploadMessage = 'Please select an image first';
      return;
    }

    this.isUploading = true;
    this.uploadMessage = '';

    this.livenessService.uploadReferenceImage(this.selectedFile).subscribe({
      next: (response) => {
        this.referenceSessionId = response.sessionId;
        this.uploadMessage = response.message;
        this.uploadSuccess = response.success;
        this.isUploading = false;

        // Create liveness session after upload
        if (this.useFaceLiveness && response.success) {
          this.createLivenessSession();
        }
      },
      error: (error) => {
        this.uploadMessage = 'Error uploading image: ' + error.message;
        this.uploadSuccess = false;
        this.isUploading = false;
      },
    });
  }

    createLivenessSession(): void {
    this.isCreatingSession = true;
    this.uploadMessage += ' Creating liveness session...';

    this.livenessService.createLivenessSession().subscribe({
      next: (response) => {
        this.livenessSessionId = response.sessionId;
        this.uploadMessage =
          'Ready for verification! Click "Start Camera" to begin.';
        this.isCreatingSession = false;
        console.log('Liveness session created:', this.livenessSessionId);
      },
      error: (error) => {
        this.uploadMessage =
          'Error creating liveness session: ' + error.message;
        this.isCreatingSession = false;
      },
    });
  }

   async startCamera(): Promise<void> {
    if (!this.referenceSessionId || !this.livenessSessionId) {
      this.verificationMessage = 'Please upload a reference image first';
      return;
    }
   // Use React component for Face Liveness if enabled
    if (this.useReactComponent && this.livenessSessionId) {
      this.showLivenessDetector = true;
      this.verificationMessage = 'Starting liveness detection...';
      return;
    }

    // Fallback to regular camera
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: 640,
          height: 480,
          facingMode: 'user',
        },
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

    closeDialog() {
    this.dialogRef.close('Close');
  }
}