import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoucherPrint } from './voucher-print';

describe('VoucherPrint', () => {
  let component: VoucherPrint;
  let fixture: ComponentFixture<VoucherPrint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoucherPrint]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoucherPrint);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
