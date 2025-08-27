// import { CommonModule, DatePipe } from '@angular/common';
// import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
// import { FormControl, ReactiveFormsModule } from '@angular/forms';
// import { animate, style, transition, trigger } from '@angular/animations';

// interface PensionerPresenceData {
//   pensionID: string;
//   nameEng: string;
//   isVerified: boolean;
//   lastVerifiedDate: string | null;
// }

// @Component({
//   selector: 'app-pensioner-presence',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, DatePipe],
//   templateUrl: './pensioner-presence.html',
//   animations: [
//     trigger('fadeInOut', [
//       transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
//     ]),
//   ],
// })
// export class PensionerPresence implements OnInit, OnDestroy {
//   @ViewChild('videoElement') videoElement?: ElementRef<HTMLVideoElement>;
  
//   // In a real app, this would be determined by an authentication service.
//   // Change to 'pensioner' to see the other view.
//   currentUserRole: 'admin' | 'pensioner' = 'admin';
//   // currentUserRole : 'pensioner' | 'admin' = 'pensioner'; // Simulating a logged-in pensioner

//   pensionIdControl = new FormControl('');
  
//   // --- UI STATE ---
//   isFinding = false;
//   pensionerFound = false;
//   pensionerNotFound = false;
//   isVerifying = false;
//   isRecording = false;
//   verificationStep: 0 | 1 | 2 | 3 = 0; // 0:Idle, 1:Instructions, 2:Recording, 3:Success
//   countdown = 0;
  
//   // --- DATA HOLDERS ---
//   pensioner!: PensionerPresenceData;
//   private videoStream: MediaStream | null = null;
//   private countdownInterval: any;

//   // --- MOCK DATABASE ---
//   private readonly PENSIONERS_DB: { [key: string]: PensionerPresenceData } = {
//     'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', isVerified: true, lastVerifiedDate: '2024-01-15T10:00:00Z' },
//     'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', isVerified: false, lastVerifiedDate: null },
//     'PENSIONER007': { pensionID: 'PENSIONER007', nameEng: 'Current Logged-in User', isVerified: true, lastVerifiedDate: '2023-12-20T14:30:00Z' }
//   };

//   constructor() {}

//   ngOnInit(): void {
//     if (this.currentUserRole === 'pensioner') {
//       // For a pensioner, automatically load their own data
//       this.pensioner = this.PENSIONERS_DB['PENSIONER007'];
//       this.pensionerFound = true;
//     }
//   }

//   ngOnDestroy(): void {
//     this.stopCamera(); // Ensure camera is off when leaving the page
//   }

//   onFindPensioner(): void {
//     const id = this.pensionIdControl.value?.trim();
//     if (!id) return;
//     this.isFinding = true;
//     this.pensionerFound = false;
//     this.pensionerNotFound = false;

//     setTimeout(() => {
//       const foundData = this.PENSIONERS_DB[id];
//       if (foundData) {
//         this.pensioner = foundData;
//         this.pensionerFound = true;
//       } else {
//         this.pensionerNotFound = true;
//       }
//       this.isFinding = false;
//     }, 1000);
//   }

//   async startVerificationProcess(): Promise<void> {
//     this.isVerifying = true;
//     this.verificationStep = 1;
//     try {
//       if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//         this.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
//         if (this.videoElement) {
//             this.videoElement.nativeElement.srcObject = this.videoStream;
//         }
//       }
//     } catch (error) {
//         console.error("Error accessing camera: ", error);
//         alert("Could not access the camera. Please ensure you have a camera and have granted permission.");
//         this.cancelVerification();
//     }
//   }

//   startRecording(): void {
//     this.verificationStep = 2;
//     this.isRecording = true;
//     this.countdown = 5;
    
//     this.countdownInterval = setInterval(() => {
//         this.countdown--;
//         if (this.countdown === 0) {
//             clearInterval(this.countdownInterval);
//             this.isRecording = false;
//             // Simulate processing and show success
//             setTimeout(() => {
//                 this.verificationStep = 3;
//                 this.pensioner.isVerified = true;
//                 this.pensioner.lastVerifiedDate = new Date().toISOString();
//                 this.stopCamera();
//             }, 1500);
//         }
//     }, 1000);
//   }

//   cancelVerification(): void {
//     this.isVerifying = false;
//     this.verificationStep = 0;
//     this.stopCamera();
//     clearInterval(this.countdownInterval);
//   }

//   private stopCamera(): void {
//     if (this.videoStream) {
//       this.videoStream.getTracks().forEach(track => track.stop());
//       this.videoStream = null;
//     }
//   }
// }

import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

interface PensionerPresenceData {
  pensionID: string;
  nameEng: string;
  isVerified: boolean;
  lastVerifiedDate: string | null;
}

@Component({
  selector: 'app-pensioner-presence',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './pensioner-presence.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class PensionerPresence implements OnInit, OnDestroy {
  @ViewChild('videoElement') videoElement?: ElementRef<HTMLVideoElement>;
  
  currentUserRole: 'admin' | 'pensioner' = 'admin';
  pensionIdControl = new FormControl('');
  
  isFinding = false;
  pensionerFound = false;
  pensionerNotFound = false;
  isVerifying = false;
  isRecording = false;
  verificationStep: 0 | 1 | 2 | 3 = 0;
  countdown = 0;
  
  // --- CRITICAL FIX: Initialize pensioner with a safe, empty object ---
  pensioner: PensionerPresenceData = this.getEmptyPensioner();
  
  private videoStream: MediaStream | null = null;
  private countdownInterval: any;

  private readonly PENSIONERS_DB: { [key: string]: PensionerPresenceData } = {
    'PID001': { pensionID: 'PID001', nameEng: 'Ram Bahadur Shrestha', isVerified: true, lastVerifiedDate: '2024-01-15T10:00:00Z' },
    'PID002': { pensionID: 'PID002', nameEng: 'Sita Kumari Poudel', isVerified: false, lastVerifiedDate: null },
    'PENSIONER007': { pensionID: 'PENSIONER007', nameEng: 'Current Logged-in User', isVerified: true, lastVerifiedDate: '2023-12-20T14:30:00Z' }
  };

  constructor() {}

  ngOnInit(): void {
    // Set the initial state based on the user's role
    this.resetToInitialState();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  onFindPensioner(): void {
    const id = this.pensionIdControl.value?.trim();
    if (!id) return;

    this.isFinding = true;
    this.resetForNewSearch(); // Reset states for a new search

    setTimeout(() => {
      const foundData = this.PENSIONERS_DB[id];
      if (foundData) {
        this.pensioner = foundData;
        this.pensionerFound = true;
      } else {
        this.pensionerNotFound = true;
      }
      this.isFinding = false;
    }, 1000);
  }

  async startVerificationProcess(): Promise<void> { 
    this.isVerifying = true;
    this.verificationStep = 1;
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (this.videoElement) {
            this.videoElement.nativeElement.srcObject = this.videoStream;
        }
      }
    } catch (error) {
        console.error("Error accessing camera: ", error);
        alert("Could not access the camera. Please ensure you have a camera and have granted permission.");
        this.cancelVerification();
    }
    }
  startRecording(): void { 
    this.verificationStep = 2;
    this.isRecording = true;
    this.countdown = 5;
    
    this.countdownInterval = setInterval(() => {
        this.countdown--;
        if (this.countdown === 0) {
            clearInterval(this.countdownInterval);
            this.isRecording = false;
            // Simulate processing and show success
            setTimeout(() => {
                this.verificationStep = 3;
                this.pensioner.isVerified = true;
                this.pensioner.lastVerifiedDate = new Date().toISOString();
                this.stopCamera();
            }, 1500);
        }
    }, 1000);
     }
  cancelVerification(): void {
this.isVerifying = false;
    this.verificationStep = 0;
    this.stopCamera();
    clearInterval(this.countdownInterval);
  
   }
  private stopCamera(): void { 

    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
      this.videoStream = null;
    }
  
   }
  
  // --- HELPER METHODS TO MANAGE STATE SAFELY ---

  private getEmptyPensioner(): PensionerPresenceData {
    // This provides a safe object for the template to bind to, preventing errors
    return {
      pensionID: '',
      nameEng: '',
      isVerified: false,
      lastVerifiedDate: null,
    };
  }

  private resetToInitialState(): void {
    if (this.currentUserRole === 'pensioner') {
      this.pensioner = this.PENSIONERS_DB['PENSIONER007'];
      this.pensionerFound = true;
    } else {
      // For admin, reset everything to the default empty state
      this.pensionerFound = false;
      this.pensionerNotFound = false;
      this.pensionIdControl.reset();
      this.pensioner = this.getEmptyPensioner();
    }
  }

  private resetForNewSearch(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.pensioner = this.getEmptyPensioner();
    this.cancelVerification();
  }
}