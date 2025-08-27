import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface PensionerTypeOption {
  value: string;
  label: string;
}

interface SchemeEntry {
  typeCode: number;
  schemeCode: number;
  schemeDescriptionNepali: string;
  schemeDescription: string;
}

@Component({
  standalone: true,
  selector: 'app-pension-scheme-define',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-pension-scheme-define.html'
})
export class PensionerPensionSchemeDefine implements OnInit {
  schemeForm!: FormGroup;
  currentDate: Date = new Date();
  isProcessing = false;
  selectedScheme: SchemeEntry | null = null;

  pensionerTypeOptions: PensionerTypeOption[] = [
    { value: 'nijamati', label: 'निजामति' },
    { value: 'police_research', label: 'प्रहरी र अनुसन्धान' },
    { value: 'teacher', label: 'शिक्षक' },
    { value: 'army', label: 'नेपाली सेना' },
    { value: 'not_defined', label: 'प्रकार नखुलेको' },
    { value: 'others', label: 'अन्य' },
    { value: 'nijamati_police_research', label: 'निजामति, प्रहरी र अनुसन्धान' }
  ];

  schemeList: SchemeEntry[] = [
    { typeCode: 1, schemeCode: 1, schemeDescriptionNepali: 'कर्मचारी आफैले पाउने निवृत्तभरण', schemeDescription: 'Pensioner Self Pension' },
    { typeCode: 1, schemeCode: 2, schemeDescriptionNepali: 'आजिवन पारिवारिक निवृत्तभरण', schemeDescription: 'Family Pension' },
    { typeCode: 1, schemeCode: 3, schemeDescriptionNepali: 'सन्तती बृत्ति र शैक्षिक बृत्ति', schemeDescription: 'Education and Santati Pension' },
    { typeCode: 1, schemeCode: 4, schemeDescriptionNepali: 'असाधारण पारिवारिक निवृत्तभरण', schemeDescription: 'Ungeneral Family Pension' },
    { typeCode: 1, schemeCode: 5, schemeDescriptionNepali: 'अशक्त बृत्ति मात्र', schemeDescription: 'Asakta Birti' },
    { typeCode: 1, schemeCode: 6, schemeDescriptionNepali: 'द्वन्दमा परि अशक्तको निवृत्तभरण + अशक्त भत्ता', schemeDescription: 'Dawandama Pari Asakta' },
    { typeCode: 1, schemeCode: 7, schemeDescriptionNepali: 'अमर प्रहरीको सन्ततीले पाउने सन्तती बृत्ति र शैक्षिक बृत्ति', schemeDescription: 'Dawandama Pari Death Santati' },
    { typeCode: 1, schemeCode: 8, schemeDescriptionNepali: 'अनाथ सन्ततीले पाउने निवृत्तभरण', schemeDescription: 'Anath Santati Le Paune Pension' },
    { typeCode: 1, schemeCode: 9, schemeDescriptionNepali: 'सात बर्षे पारिवारिक निवृत्तभरण', schemeDescription: 'Seven Year Family Pension' },
    { typeCode: 1, schemeCode: 10, schemeDescriptionNepali: 'सात बर्षे पुरा तलब', schemeDescription: 'Seven Year Full Salary' }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.schemeForm = this.fb.group({
      pensionerTypeCode: ['', Validators.required],
      schemeNepali: ['', Validators.required],
      schemeEnglish: ['', Validators.required]
    });
  }

  isFieldInvalid(field: string): boolean {
    const ctrl = this.schemeForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSchemeSelect(scheme: SchemeEntry): void {
    this.selectedScheme = scheme;
    this.schemeForm.patchValue({
      schemeNepali: scheme.schemeDescriptionNepali,
      schemeEnglish: scheme.schemeDescription
    });
  }

  onNew(): void {
    this.schemeForm.reset();
    this.selectedScheme = null;
  }

  onSave(): void {
    if (this.schemeForm.invalid) {
      this.schemeForm.markAllAsTouched();
      return;
    }
    this.isProcessing = true;
    setTimeout(() => {
      console.log('Saved scheme:', this.schemeForm.value);
      alert('Pension scheme saved successfully!');
      this.isProcessing = false;
      this.onNew();
    }, 1500);
  }

  onUpdate(): void {
    if (this.schemeForm.invalid) {
      this.schemeForm.markAllAsTouched();
      return;
    }
    this.isProcessing = true;
    setTimeout(() => {
      console.log('Updated scheme:', this.schemeForm.value);
      alert('Pension scheme updated successfully!');
      this.isProcessing = false;
    }, 1500);
  }

  onPrint(): void {
    window.print();
  }
}
