import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PensionerInfoService } from '../../../services/pensioner-info.service';

@Component({
  selector: 'app-pensioner-ids',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './panno-citizenship-national-id.html',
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
export class PannoCitizenshipNationalID implements OnInit {
  pensionIdControl = new FormControl('', Validators.required);
  idsForm!: FormGroup;

  isFinding = false;
  isUpdating = false;
  pensionerFound = false;
  pensionerNotFound = false;

  currentPensioner: any = null;
  specialCategories: string[] = ['None', '90 Year Old or Above', 'Disable', 'Indian', 'Educational', 'Santati'];

  constructor(private fb: FormBuilder, private infoService: PensionerInfoService) {}

  ngOnInit(): void {
    this.idsForm = this.fb.group({
      panNo: [''],
      citizenship: [''],
      nationalId: [''],
      specialCategory: ['None', Validators.required]
    });
  }

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    this.infoService.getPensionerInfo(id).subscribe({
      next: (res) => {
        if (res && res.data) {
          this.currentPensioner = res.data;
          // Prepopulate form if possible
          this.idsForm.patchValue({
            panNo: res.data.panNumber || '',
            citizenship: res.data.citizenshipNo || '',
            nationalId: res.data.nationalId || '',
            specialCategory: res.data.specialCategory || 'None'
          });
          this.pensionerFound = true;
        } else {
          this.pensionerNotFound = true;
        }
        this.isFinding = false;
      },
      error: () => {
        this.pensionerFound = false;
        this.pensionerNotFound = true;
        this.isFinding = false;
      }
    });
  }

  onUpdate(): void {
    if (this.idsForm.invalid || !this.pensionIdControl.value) {
      alert('Please select a category and fill the form.');
      return;
    }
    this.isUpdating = true;
    const id = this.pensionIdControl.value.trim();
    const updateData = {
      panNumber: this.idsForm.value.panNo,
      citizenshipNo: this.idsForm.value.citizenship,
      nationalId: this.idsForm.value.nationalId,
      specialCategory: this.idsForm.value.specialCategory
    };
    this.infoService.updatePensionerInfo(id, updateData).subscribe({
      next: () => {
        alert('Pensioner IDs updated successfully!');
        this.isUpdating = false;
      },
      error: () => {
        alert('Update failed!');
        this.isUpdating = false;
      }
    });
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.currentPensioner = null;
    this.idsForm.reset({ specialCategory: 'None' });
  }
}