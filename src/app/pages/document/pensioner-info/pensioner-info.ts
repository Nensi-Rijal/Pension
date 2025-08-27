import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { PensionerInfoService } from '../../../services/pensioner-info.service';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule, CurrencyPipe } from '@angular/common';

interface PensionerInfoData {
  pensionId: string;
  sanketNo: string;
  nameNep: string;
  nameEng: string;
  type: string;
  category: string;
  post: string;
  level: string;
  accountNo: string;
  retiredOffice: string;
  retiredDate: string;
  dateOfDeath: string | null;
  disable: boolean;
  presenceDate: string;
  pStartDate: string;
  endDate: string | null;
  subName: string;
  subNameEng: string;
  relation: string;
  gender: string;
  address: string;
  dateOfBirth: string;
  pensionScheme: string;
  startPenAmt: number;
  bankName: string;
  district: string;
  phoneNo: string;
  calculationUpto: string;
  newPensAmt: number;
  status: string;
  receivePerc: number;
  remarks: string;
  insuAmt: number;
  married: boolean;
  pensionerType: 'Main' | 'Sub';
  verifiedStatus: string;
  payStartDate: string;
}

@Component({
  selector: 'app-pensioner-info',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './pensioner-info.html',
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
export class PensionerInfo {
  pensionIdControl = new FormControl('', Validators.required);

  isFinding = false;
  pensionerFound = false;
  pensionerNotFound = false;

  pensioner: PensionerInfoData | null = null;

  constructor(
    private router: Router,
    private infoService: PensionerInfoService
  ) {}

  onFindPensioner(): void {
    if (this.pensionIdControl.invalid) return;
    const id = this.pensionIdControl.value!.trim();
    this.isFinding = true;
    this.resetPage();

    this.infoService.getPensionerInfo(id).subscribe({
      next: (res) => {
        if (res && res.data) {
          this.pensioner = res.data;
          this.pensionerFound = true;
        } else {
          this.pensionerNotFound = true;
        }
        this.isFinding = false;
      },
      error: () => {
        this.pensionerNotFound = true;
        this.isFinding = false;
      }
    });
  }

  onViewDocuments(): void {
    if (!this.pensionerFound || !this.pensioner) return;
    this.router.navigate(['/documents-view'], { queryParams: { pensionerId: this.pensioner.pensionId } });
  }

  private resetPage(): void {
    this.pensionerFound = false;
    this.pensionerNotFound = false;
    this.pensioner = null;
  }
}