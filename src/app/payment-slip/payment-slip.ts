import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface PaymentSlipData {
  voucherNo: string;
  date: string;
  pensionId: string;
  accountNo: string;
  name: string;
  address: string;
  type: string;
  post: string;
  category: string;
  retirementOffice: string;
  grade: string;
  retirementDate: string;
  startPension: number;
  currentPension: number;
  pensionType: string;
  currentPensionDate: string;
  bankNameCode: string;
  calculationAmount: number;
  otherCalculationAmount: number;
  newPensionStartDate: string;
  totalCalculationAmount: number;
  taxAmount: number;
  newPensionEndDate: string;
  statementDate: string;
  newPensionAmount: number;
  statementAmount: number;
  newPensionType: string;
  pensionAdjustmentTransfer: number;
  particulars: string;
  otherAccountPayment: number;
  directPayment: number;
}

@Component({
  selector: 'app-payment-slip',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-slip.html'
})
export class PaymentSlipComponent {
  @Input() data!: PaymentSlipData;

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  getCurrentNepaliDate(): string {
    return '2082/04/04'; // This should be replaced with actual Nepali date conversion
  }

  printSlip(): void {
    window.print();
  }
}
