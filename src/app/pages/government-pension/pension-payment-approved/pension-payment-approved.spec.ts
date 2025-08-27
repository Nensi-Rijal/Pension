import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionPaymentApproved } from './pension-payment-approved';

describe('PensionPaymentApproved', () => {
  let component: PensionPaymentApproved;
  let fixture: ComponentFixture<PensionPaymentApproved>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionPaymentApproved]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionPaymentApproved);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
