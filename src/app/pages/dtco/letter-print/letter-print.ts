import { CommonModule } from '@angular/common';
import { Component }    from '@angular/core';
import { Router }       from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

 /* ------------------------------------------------------------------+
     Data Interface                                                     |
  +-------------------------------------------------------------------*/
  interface PensionerData {
    tranId: string;
    pensionId: string;
    name: string;
    type: string;
    category: string;
    post: string;
    level: string;
    pensionStartDate: string;
    scheme: string;
    monthlyPension: number;
    bankName: string;
    branch: string;
  }

@Component({
  selector   : 'app-letter-print',
  standalone : true,
  imports    : [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './letter-print.html'
})
export class LetterPrint {

  /* ------------------------------------------------------------------+
     Reactive Form Definition                                           |
  +-------------------------------------------------------------------*/
  letterPrintForm!: FormGroup;

 

  /* ------------------------------------------------------------------+
     Static Data (replace with API calls later)                        |
  +-------------------------------------------------------------------*/
  readonly PENSIONER_TRANSACTIONS: PensionerData[] = [
    {
      tranId: 'TXN001',
      pensionId: 'PEN001',
      name: 'राम बहादुर श्रेष्ठ',
      type: 'सरकारी कर्मचारी',
      category: 'अधिकृत',
      post: 'शाखा अधिकृत',
      level: 'सातौं तह',
      pensionStartDate: '२०७७/०१/१५',
      scheme: 'CPS',
      monthlyPension: 45000,
      bankName: 'नेपाल बैंक लिमिटेड',
      branch: 'काठमाडौं मुख्य शाखा'
    },
    {
      tranId: 'TXN002',
      pensionId: 'PEN002',
      name: 'सीता कुमारी पौडेल',
      type: 'शिक्षक',
      category: 'शिक्षक',
      post: 'प्रधानाध्यापक',
      level: 'छैटौं तह',
      pensionStartDate: '२०७६/०६/३०',
      scheme: 'OPS',
      monthlyPension: 38000,
      bankName: 'राष्ट्रिय बाणिज्य बैंक',
      branch: 'पोखरा शाखा'
    },
    {
      tranId: 'TXN003',
      pensionId: 'PEN003',
      name: 'हरि प्रसाद शर्मा',
      type: 'सरकारी कर्मचारी',
      category: 'सहायक',
      post: 'कार्यालय सहायक',
      level: 'पाँचौं तह',
      pensionStartDate: '२०७८/०३/१०',
      scheme: 'CPS',
      monthlyPension: 32000,
      bankName: 'नेपाल इन्भेष्टमेन्ट बैंक',
      branch: 'चितवन शाखा'
    }
  ];

  pensionerData: PensionerData | null = null;
  transactionNotFound = false;
  showLetterPreview = false;

  /* ------------------------------------------------------------------+
     UI State Management                                                |
  +-------------------------------------------------------------------*/
  isPreviewing = false;
  isPrinting = false;
  isProcessing = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  /* ------------------------------------------------------------------+
     Form Initialization                                                |
  +-------------------------------------------------------------------*/
  private initializeForm(): void {
    this.letterPrintForm = this.fb.group({
      tranId: ['', Validators.required],
      pensionId: [''],
      letterType: ['', Validators.required],
      nominee: [''],
      note1: [''],
      note2: [''],
      cc1: [''],
      cc2: [''],
      cc3: ['']
    });
  }

  /* ------------------------------------------------------------------+
     Helper: Check if field is invalid and touched                     |
  +-------------------------------------------------------------------*/
  isFieldInvalid(fieldName: string): boolean {
    const control = this.letterPrintForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ------------------------------------------------------------------+
     Find Transaction by Transaction ID                                |
  +-------------------------------------------------------------------*/
  onFindTransaction(): void {
    const tranId = this.letterPrintForm.get('tranId')?.value?.trim();
    
    if (!tranId) {
      this.pensionerData = null;
      this.transactionNotFound = false;
      this.showLetterPreview = false;
      return;
    }

    // Reset states
    this.transactionNotFound = false;
    this.pensionerData = null;
    this.showLetterPreview = false;

    // Simulate API call delay
    setTimeout(() => {
      const foundTransaction = this.PENSIONER_TRANSACTIONS.find(transaction => 
        transaction.tranId.toLowerCase() === tranId.toLowerCase()
      );

      if (foundTransaction) {
        this.pensionerData = foundTransaction;
        this.transactionNotFound = false;
        
        // Auto-populate pension ID
        this.letterPrintForm.patchValue({
          pensionId: foundTransaction.pensionId
        });
      } else {
        this.pensionerData = null;
        this.transactionNotFound = true;
        
        // Clear pension ID
        this.letterPrintForm.patchValue({
          pensionId: ''
        });
      }
    }, 800);
  }

  /* ------------------------------------------------------------------+
     Preview Letter                                                     |
  +-------------------------------------------------------------------*/
  onPreviewLetter(): void {
    if (!this.pensionerData || this.letterPrintForm.invalid) return;

    this.isPreviewing = true;
    this.isProcessing = true;

    // Simulate loading delay
    setTimeout(() => {
      this.showLetterPreview = true;
      this.isPreviewing = false;
      this.isProcessing = false;
      
      // Scroll to letter preview
      setTimeout(() => {
        const element = document.querySelector('.letter-preview-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }, 1000);
  }

  /* ------------------------------------------------------------------+
     Print Letter                                                       |
  +-------------------------------------------------------------------*/
  onPrintLetter(): void {
    if (!this.pensionerData || this.letterPrintForm.invalid) return;

    this.isPrinting = true;
    this.isProcessing = true;

    // Show letter first if not already shown
    if (!this.showLetterPreview) {
      this.showLetterPreview = true;
    }

    // Simulate processing delay
    setTimeout(() => {
      // Print the letter
      const printContent = document.getElementById('letterContent');
      if (printContent) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Letter - ${this.pensionerData?.pensionId}</title>
                <style>
                  body { font-family: 'Mukti', sans-serif; font-size: 12px; margin: 20px; line-height: 1.6; }
                  .letter-header { text-align: center; margin-bottom: 20px; border-bottom: 1px solid #000; padding-bottom: 15px; }
                  .letter-content { }
                  .table { width: 100%; border-collapse: collapse; margin: 15px 0; }
                  .table th, .table td { border: 1px solid #000; padding: 8px; font-size: 11px; }
                  .fw-bold { font-weight: bold; }
                  .text-center { text-align: center; }
                  .text-end { text-align: right; }
                  .signature-section { margin-top: 40px; text-align: right; }
                  .signature-line { height: 1px; background: #000; width: 200px; margin-bottom: 5px; margin-left: auto; }
                  .copy-section { margin-top: 30px; border-top: 1px solid #000; padding-top: 15px; }
                  .ms-3 { margin-left: 20px; }
                  .row { display: flex; margin-bottom: 10px; }
                  .col-6 { width: 50%; }
                </style>
              </head>
              <body>
                ${printContent.innerHTML}
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.print();
          printWindow.close();
        }
      }

      this.isPrinting = false;
      this.isProcessing = false;
    }, 1500);
  }

  /* ------------------------------------------------------------------+
     Get Current Nepali Date                                           |
  +-------------------------------------------------------------------*/
  getCurrentNepaliDate(): string {
    // This would typically convert current date to Nepali calendar
    // For now, returning a sample Nepali date
    return '२०८१/०३/२५';
  }

  /* ------------------------------------------------------------------+
     Get Letter Number                                                  |
  +-------------------------------------------------------------------*/
  getLetterNumber(): string {
    // Generate letter number based on transaction ID and current date
    return `${this.pensionerData?.tranId}/२०८१`;
  }

  /* ------------------------------------------------------------------+
     Get Letter Subject                                                 |
  +-------------------------------------------------------------------*/
  getLetterSubject(): string {
    const letterType = this.letterPrintForm.get('letterType')?.value;
    const subjectMap: { [key: string]: string } = {
      'pension_certificate': 'निवृत्तभरण प्रमाणपत्र सम्बन्धमा',
      'pension_verification': 'निवृत्तभरण प्रमाणीकरण सम्बन्धमा',
      'pension_statement': 'निवृत्तभरण विवरण सम्बन्धमा',
      'pension_transfer': 'निवृत्तभरण स्थानान्तरण सम्बन्धमा',
      'pension_adjustment': 'निवृत्तभरण समायोजन सम्बन्धमा',
      'pension_stop': 'निवृत्तभरण रोक्का सम्बन्धमा',
      'pension_resume': 'निवृत्तभरण पुनः सुरु सम्बन्धमा',
      'medical_allowance': 'चिकित्सा भत्ता सम्बन्धमा',
      'family_pension': 'पारिवारिक निवृत्तभरण सम्बन्धमा',
      'other': 'निवृत्तभरण सम्बन्धी विषयमा'
    };
    return subjectMap[letterType] || 'निवृत्तभरण सम्बन्धमा';
  }

  /* ------------------------------------------------------------------+
     Get Letter Body                                                    |
  +-------------------------------------------------------------------*/
  getLetterBody(): string {
    const letterType = this.letterPrintForm.get('letterType')?.value;
    const bodyMap: { [key: string]: string } = {
      'pension_certificate': 'तपाईंको निवृत्तभरण प्रमाणपत्र सम्बन्धमा यो पत्र लेखिएको छ। तपाईंको निवृत्तभरणको विवरण तलको तालिकामा उल्लेख गरिएको छ।',
      'pension_verification': 'तपाईंको निवृत्तभरण प्रमाणीकरण सम्बन्धमा यो पत्र लेखिएको छ। तपाईंको निवृत्तभरणको सत्यता प्रमाणित गरिन्छ।',
      'pension_statement': 'तपाईंको निवृत्तभरणको विस्तृत विवरण प्रदान गर्न यो पत्र लेखिएको छ।',
      'pension_transfer': 'तपाईंको निवृत्तभरण स्थानान्तरण सम्बन्धमा यो पत्र लेखिएको छ।',
      'pension_adjustment': 'तपाईंको निवृत्तभरण रकम समायोजन सम्बन्धमा यो पत्र लेखिएको छ।',
      'pension_stop': 'तपाईंको निवृत्तभरण रोक्का गर्ने सम्बन्धमा यो पत्र लेखिएको छ।',
      'pension_resume': 'तपाईंको निवृत्तभरण पुनः सुरु गर्ने सम्बन्धमा यो पत्र लेखिएको छ।',
      'medical_allowance': 'तपाईंको चिकित्सा भत्ता सम्बन्धमा यो पत्र लेखिएको छ।',
      'family_pension': 'तपाईंको पारिवारिक निवृत्तभरण सम्बन्धमा यो पत्र लेखिएको छ।',
      'other': 'तपाईंको निवृत्तभरण सम्बन्धी विषयमा यो पत्र लेखिएको छ।'
    };
    return bodyMap[letterType] || 'तपाईंको निवृत्तभरण सम्बन्धमा यो पत्र लेखिएको छ।';
  }

  /* ------------------------------------------------------------------+
     Clear Transaction ID Error on Input Change                        |
  +-------------------------------------------------------------------*/
  onTransactionIdChange(): void {
    this.transactionNotFound = false;
    this.pensionerData = null;
    this.showLetterPreview = false;
  }

  /* ------------------------------------------------------------------+
     Cancel Navigation                                                  |
  +-------------------------------------------------------------------*/
  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
