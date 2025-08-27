import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionPayment } from './pension-payment';

describe('PensionPayment', () => {
  let component: PensionPayment;
  let fixture: ComponentFixture<PensionPayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionPayment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionPayment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
