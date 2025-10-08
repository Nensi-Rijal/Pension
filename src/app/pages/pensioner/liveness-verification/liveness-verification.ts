import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { configureAmplify } from '../../../_configs/amplify-config';
import { LivenessService } from '../../../_services/liveness.service';
import { ReactLivenessBridgeComponent } from './ReactLivenessBridge';

@Component({
  selector: 'app-liveness-verification',
  imports: [CommonModule, ReactLivenessBridgeComponent],
  templateUrl: './liveness-verification.html',
  styleUrl: './liveness-verification.css',
})
export class LivenessVerification {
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

  instructions = [
    'Look directly at the camera',
    'Ensure good lighting',
    'Keep your face centered and still',
    'Remove sunglasses or masks',
    'Follow any on-screen prompts',
  ];

  constructor(private livenessService: LivenessService) {}

  ngOnInit() {
    configureAmplify();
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
    // if (!this.referenceSessionId || !this.livenessSessionId) {
    //   this.verificationMessage = 'Please upload a reference image first';
    //   return;
    // }

    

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

  onLivenessAnalysisComplete(results: any): void {
    console.log('Liveness analysis complete:', results);
    this.showLivenessDetector = false;
    this.isVerifying = true;
    this.verificationMessage =
      'Analysis complete! Verifying with reference image...';

    // Now verify with face matching
    setTimeout(() => this.verifyWithFaceLiveness(), 500);
  }

  onLivenessError(error: Error): void {
    console.error('Liveness detection error:', error);
    this.showLivenessDetector = false;
    this.verificationMessage = 'Liveness detection failed: ' + error.message;
    this.isVerifying = false;
  }

  captureAndVerify(): void {
    if (!this.videoElement || !this.canvasElement) {
      return;
    }

    this.isVerifying = true;
    this.verificationMessage = 'Verifying...';
    this.verificationResult = null; // Clear previous results

    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas to base64
    const imageDataUrl = canvas.toDataURL('image/jpeg');

    console.log('Sending verification request...');

    // Use Face Liveness API if available, otherwise fallback to old method
    if (
      this.useFaceLiveness &&
      this.livenessSessionId &&
      this.referenceSessionId
    ) {
      console.log('Using Face Liveness API for verification...');
      setTimeout(() => this.verifyWithFaceLiveness(), 1000);
    } else {
      // Fallback to old method
      console.log('Using legacy verification method...');
      this.livenessService
        .verifyLiveness(this.referenceSessionId!, imageDataUrl)
        .subscribe({
          next: (response) => {
            console.log('Received response:', response);
            this.verificationResult = { ...response };
            this.verificationMessage = response.message;
            this.isVerifying = false;
            this.stopCamera();
          },
          error: (error) => {
            console.error('Verification error:', error);
            this.verificationMessage =
              'Error during verification: ' + error.message;
            this.verificationResult = null;
            this.isVerifying = false;
          },
        });
    }
  }

  verifyWithFaceLiveness(): void {
    if (!this.livenessSessionId || !this.referenceSessionId) {
      this.verificationMessage = 'Session IDs missing';
      this.isVerifying = false;
      return;
    }

    console.log('Verifying with Face Liveness API...');
    console.log('Liveness Session ID:', this.livenessSessionId);
    console.log('Reference Session ID:', this.referenceSessionId);

    this.livenessService
      .verifyWithLiveness(this.livenessSessionId, this.referenceSessionId)
      .subscribe({
        next: (response) => {
          console.log('Received Face Liveness response:', response);
          this.verificationResult = { ...response };
          this.verificationMessage = response.message;
          this.isVerifying = false;
          this.stopCamera();
        },
        error: (error) => {
          console.error('Face Liveness verification error:', error);
          this.verificationMessage =
            'Error during verification: ' +
            (error.error?.message || error.message);
          this.verificationResult = null;
          this.isVerifying = false;
        },
      });
  }

  stopCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.showCamera = false;
    this.verificationResult=false;
  }

  reset(): void {
    this.selectedFile = null;
    this.referenceSessionId = null;
    this.livenessSessionId = null;
    this.previewUrl = null;
    this.showCamera = false;
    this.uploadMessage = '';
    this.verificationMessage = '';
    this.verificationResult = null;
    this.uploadSuccess = false;
    this.stopCamera();

    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
