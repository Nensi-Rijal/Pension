import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerAdjustmentTransaction } from './pensioner-adjustment-transaction';

describe('PensionerAdjustmentTransaction', () => {
  let component: PensionerAdjustmentTransaction;
  let fixture: ComponentFixture<PensionerAdjustmentTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerAdjustmentTransaction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerAdjustmentTransaction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
