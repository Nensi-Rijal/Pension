import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAdditionalPaymentList } from './bank-additional-payment-list';

describe('BankAdditionalPaymentList', () => {
  let component: BankAdditionalPaymentList;
  let fixture: ComponentFixture<BankAdditionalPaymentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAdditionalPaymentList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankAdditionalPaymentList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
