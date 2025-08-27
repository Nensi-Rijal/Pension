import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyPaymentSummary } from './monthly-payment-summary';

describe('MonthlyPaymentSummary', () => {
  let component: MonthlyPaymentSummary;
  let fixture: ComponentFixture<MonthlyPaymentSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyPaymentSummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyPaymentSummary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
