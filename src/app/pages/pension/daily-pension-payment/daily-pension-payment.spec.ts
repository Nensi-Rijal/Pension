import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyPensionPayment } from './daily-pension-payment';

describe('DailyPensionPayment', () => {
  let component: DailyPensionPayment;
  let fixture: ComponentFixture<DailyPensionPayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyPensionPayment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyPensionPayment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
