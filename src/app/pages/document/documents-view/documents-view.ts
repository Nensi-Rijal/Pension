import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerDocumentService } from '../../../services/pensioner-document.service';

interface Document {
  id: number;
  pensionerId: string;
  fileName: string;
  description: string;
  uploadDate: string;
  fileType: 'image' | 'pdf' | 'doc' | 'other';
  fileUrl?: string;
}

@Component({
  selector: 'app-documents-view',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './documents-view.html',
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
export class DocumentsView {
  viewerCodeControl = new FormControl('', Validators.required);

  isViewing = false;
  documentsFound = false;
  documentsNotFound = false;
  currentDocuments: Document[] = [];

  constructor(private docService: PensionerDocumentService) {}

  onViewDocuments(): void {
    if (this.viewerCodeControl.invalid) {
      return;
    }
    const id = this.viewerCodeControl.value!.trim();
    this.isViewing = true;
    this.resetViewState();

    this.docService.getDocuments(id).subscribe({
      next: (res) => {
        const docs = (res && res.data) ? res.data : [];
        this.currentDocuments = docs.map((doc: any) => ({
          id: doc.id,
          pensionerId: doc.pensionerId,
          fileName: doc.fileName,
          description: doc.description,
          uploadDate: doc.createdDate || doc.uploadDate || '',
          fileType: (doc.fileType || 'other') as 'image' | 'pdf' | 'doc' | 'other',
          fileUrl: doc.fileUrl || ''
        }));
        this.documentsFound = true;
        this.documentsNotFound = docs.length === 0;
        this.isViewing = false;
      },
      error: () => {
        this.documentsFound = false;
        this.documentsNotFound = true;
        this.isViewing = false;
      }
    });
  }

  private resetViewState(): void {
    this.documentsFound = false;
    this.documentsNotFound = false;
    this.currentDocuments = [];
  }

  onDownload(doc: Document): void {
    this.docService.downloadDocument(doc.id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.fileName;
      a.click();
      window.URL.revokeObjectURL(url);
    });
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
}