import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerDocumentService } from '../../../services/pensioner-document.service';

@Component({
  selector: 'app-pensioner-file-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-file-upload.html',
  animations: [   // 👈 Add this block
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class PensionerFileUpload implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  pensionerForm!: FormGroup;
  uploadForm!: FormGroup;

  isFinding = false;
  isUploading = false;
  pensionerFound = false;
  pensionerNotFound = false;

  currentPensioner: any = null;
  currentDocuments: any[] = [];
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private docService: PensionerDocumentService
  ) {}

  ngOnInit(): void {
    this.pensionerForm = this.fb.group({
      name: [''], type: [''], category: [''], post: [''], level: [''],
      pensionStartDate: [''], scheme: [''], monthlyPension: [''],
      bankName: [''], branch: [''],
    });
    this.uploadForm = this.fb.group({
      description: ['', Validators.required],
      file: [null, Validators.required],
    });
  }

  onFindPensioner(): void {
    const id = this.pensionIdControl.value?.trim();
    if (!id) return;
    this.isFinding = true;
    this.pensionerNotFound = false;
    this.resetDetails();

    // Get pensioner info from backend
    this.docService.getDocuments(id).subscribe({
      next: (res) => {
        if (res && res.data && Array.isArray(res.data)) {
          this.currentDocuments = res.data;
          this.pensionerFound = true;
        } else {
          this.pensionerNotFound = true;
        }
        this.isFinding = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.pensionerNotFound = true;
        this.isFinding = false;
        this.cdr.detectChanges();
      }
    });
    // For details, you can fetch using a PensionerInfoService
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.uploadForm.patchValue({ file: this.selectedFile });
    }
  }

  onUpload(): void {
    if (this.uploadForm.invalid || !this.selectedFile || !this.pensionIdControl.value) {
      alert('Please provide a description and select a file.');
      return;
    }
    this.isUploading = true;
    this.docService.uploadDocument(
      this.pensionIdControl.value,
      this.selectedFile,
      this.uploadForm.value.description
    ).subscribe({
      next: (res) => {
        this.currentDocuments.unshift(res.data);
        this.isUploading = false;
        this.uploadForm.reset();
        this.selectedFile = null;
        this.cdr.detectChanges();
        alert('File uploaded successfully!');
      },
      error: () => {
        this.isUploading = false;
        alert('File upload failed');
      }
    });
  }

  onDeleteFile(docId: string): void {
    if (confirm('Are you sure you want to delete this document?')) {
      this.docService.deleteDocument(+docId).subscribe({
        next: () => {
          this.currentDocuments = this.currentDocuments.filter(d => d.id !== +docId);
          this.cdr.detectChanges();
        }
      });
    }
  }

  onViewFile(doc: any): void {
  if (doc && doc.id) {
    this.docService.viewDocument(doc.id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
      setTimeout(() => window.URL.revokeObjectURL(url), 60000); // Optionally revoke after 1 min
    });
  }
}

  private resetDetails(): void {
    this.pensionerFound = false;
    this.currentPensioner = null;
    this.currentDocuments = [];
    this.pensionerForm.reset();
    this.uploadForm.reset();
  }
}