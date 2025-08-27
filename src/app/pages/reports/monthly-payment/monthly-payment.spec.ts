import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyPayment } from './monthly-payment';

describe('MonthlyPayment', () => {
  let component: MonthlyPayment;
  let fixture: ComponentFixture<MonthlyPayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyPayment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyPayment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
