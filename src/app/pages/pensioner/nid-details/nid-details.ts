import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NidService } from '../../../_services/nid.service';
import { UtilsService } from '../../../_services/utils.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-nid-details',
  imports: [SharedModule],
  templateUrl: './nid-details.html',
  styleUrl: './nid-details.css',
})
export class NidDetails {
  isLoading = false;
  nid: any;
  nidDetails: any;
  imageUrl: SafeUrl | null = null;

  constructor(
    private sanitizer: DomSanitizer,
    private dialogRef: MatDialogRef<NidDetails>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private nidService: NidService,
    private utilsService: UtilsService,
  ) {
    this.nid = dialogData.nid;
  }

  ngOnInit(): void {
    this.getDetailsByNid();
  }

  private getDetailsByNid() {
    if (!this.nid) return;
    this.isLoading = true;
    this.nidService.getCitizenDataByNin(this.nid).subscribe({
      next: (data) => {
        this.nidDetails = data.citizenDataForPublicServiceCommision;
        if (this.nidDetails && this.nidDetails.portraitImage) {
          this.imageUrl = this.convertBytesForImageDisplay(this.nidDetails.portraitImageJpeg);
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  // convertBytesForImageDisplay(bytes: any) {
  //   return 'data:image/jpeg;base64,' + bytes;
  // }

  convertBytesForImageDisplay(bytes: any): SafeUrl {
    // console.log(bytes);
    const imageUrl = 'data:image/jpeg;base64,' + bytes;
    return this.sanitizer.bypassSecurityTrustUrl(imageUrl);
  }

  closeDialog() {
    this.dialogRef.close('Close');
  }
}
