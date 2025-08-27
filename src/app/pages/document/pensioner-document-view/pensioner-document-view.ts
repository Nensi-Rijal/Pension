import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerDocumentService } from '../../../services/pensioner-document.service';

interface Pensioner {
  pensionID: string; nameEng: string; type: string; category: string; post: string;
  level: string; pensionStartDate: string; scheme: string; monthlyPension: number;
  bankName: string; branch: string;
}
interface Document {
  id: number;
  pensionerId: string;
  fileName: string;
  description: string;
  uploadDate: string;
  fileType: 'image' | 'pdf' | 'doc' | 'other';
  fileUrl?: string;
  iconClass?: string;
}

@Component({
  selector: 'app-pensioner-document-view',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-document-view.html',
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
export class PensionerDocumentView {
  pensionIdControl = new FormControl('', Validators.required);

  isFinding = false;
  pensionerFound = false;
  pensionerNotFound = false;

  currentPensioner: Pensioner | null = null;
  currentDocuments: Document[] = [];

  constructor(private docService: PensionerDocumentService) {}

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    // Load documents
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
          fileUrl: doc.fileUrl || '',
          iconClass: this.getIconForFileType(doc.fileType)
        }));
        this.pensionerFound = true;
        this.pensionerNotFound = false;
        this.isFinding = false;
        // You can also call a pensioner info service here to fetch details.
      },
      error: () => {
        this.pensionerFound = false;
        this.pensionerNotFound = true;
        this.isFinding = false;
      }
    });
  }

  private getIconForFileType(fileType: string): string {
    switch (fileType) {
      case 'image': return 'bi-file-earmark-image text-primary';
      case 'pdf': return 'bi-file-earmark-pdf text-danger';
      case 'doc': return 'bi-file-earmark-word text-info';
      default: return 'bi-file-earmark-text text-secondary';
    }
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.currentDocuments = [];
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