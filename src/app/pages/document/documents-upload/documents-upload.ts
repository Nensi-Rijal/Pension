import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerDocumentService } from '../../../services/pensioner-document.service';

interface GeneralDocument {
  id?: number;
  pensionerId: string;
  documentType: string;
  description?: string;
  fileName: string;
  uploadDate?: string;
  fileUrl?: string;
}

@Component({
  selector: 'app-documents-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './documents-upload.html',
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
export class DocumentsUpload implements OnInit {
  uploadForm!: FormGroup;
  isUploading = false;
  documentTypes: string[] = [
    'PAN Card',
    'Citizenship (Front)',
    'Citizenship (Back)',
    'Passport Size Photo',
    'Bank Account Statement',
    'Retirement Letter',
    'Other',
  ];
  recentUploads: GeneralDocument[] = [];
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private docService: PensionerDocumentService
  ) {}

  ngOnInit(): void {
    this.uploadForm = this.fb.group({
      pensionerId: ['', Validators.required],
      documentType: ['', Validators.required],
      description: [''],
      file: [null, Validators.required],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.uploadForm.get(field);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.uploadForm.patchValue({ file: this.selectedFile });
      this.uploadForm.get('file')?.markAsTouched();
    }
  }

  onSubmit(): void {
    if (this.uploadForm.invalid || !this.selectedFile) {
      this.uploadForm.markAllAsTouched();
      return;
    }

    this.isUploading = true;
    const { pensionerId, description, documentType } = this.uploadForm.value;

    this.docService.uploadDocument(
      pensionerId,
      this.selectedFile,
      description,
      documentType
    ).subscribe({
      next: (res) => {
        this.isUploading = false;
        if (res && res.data) {
          const doc = res.data;
          this.recentUploads.unshift({
            id: doc.id,
            pensionerId: doc.pensionerId,
            documentType: doc.documentType,
            description: doc.description,
            fileName: doc.fileName,
            uploadDate: new Date().toISOString(),
            fileUrl: ''
          });
        }
        alert('Document uploaded successfully!');
        this.uploadForm.reset();
        this.selectedFile = null;
        this.uploadForm.get('documentType')?.setValue('');
        this.uploadForm.markAsPristine();
        this.uploadForm.markAsUntouched();
        this.cdr.detectChanges();
      },
      error: () => {
        this.isUploading = false;
        alert('Upload failed');
        this.cdr.detectChanges();
      }
    });
  }
}