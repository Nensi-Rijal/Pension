import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { SharedModule } from '../../../../shared/shared-module';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../../../_services/common.service';
import { PensionerRegistrationService } from '../../../../_services/pensioner-registration.service';
import { UtilsService } from '../../../../_services/utils.service';

@Component({
  selector: 'app-add-pensioner-presence-live',
  imports: [SharedModule],
  templateUrl: './add-pensioner-presence-live.html',
  styleUrl: './add-pensioner-presence-live.css',
})
export class AddPensionerPresenceLive implements OnDestroy {
  isLoading = false;
  entryForm: FormGroup;
  editId: any;
  isEdit = false;
  titleText: string = '';
  statusList: any;
  subPNo: string | null = null;
  nameNep: string | null = null;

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
    private utilsService: UtilsService
  ) {
    this.entryForm = this.fb.group({
      id: [''],
      pensionSubPNo: ['', Validators.required],
      presentDate: ['', Validators.required],
      nid: [''],
      remarks: [''],
      status: ['', Validators.required],
    });

    this.editId = dialogData.id;
    this.isEdit = dialogData.isEdit;
    this.titleText = dialogData.titleText;
    this.subPNo = dialogData.subPNo;
    this.nameNep = dialogData.nameNep;
    this.entryForm.get('pensionSubPNo')?.setValue(dialogData.subPNo);
  }

  ngOnInit(): void {
    this.loadInitialData();
    if (this.isEdit) {
      this.getById();
    }
  }

  ngOnDestroy(): void {
    this.stopStream();
  }

  private stopStream() {
    this.showCamera = false;
    this.videoElement.nativeElement.srcObject = null;
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
  }

  private loadInitialData() {
    this.isLoading = true;
    forkJoin([this.commonService.getStatusList()]).subscribe({
      next: ([statusData]) => {
        this.statusList = statusData;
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
    this.pensionerRegistrationService
      .getPensionPresenceById(this.editId)
      .subscribe({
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

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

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
    if (!this.capturedFile) return;

    this.isLoading = true;
    this.pensionerRegistrationService
      .savePensionPresence(this.capturedFile, this.entryForm.value)
      .subscribe({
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
