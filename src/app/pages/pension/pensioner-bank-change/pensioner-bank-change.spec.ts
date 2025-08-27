import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerBankChange } from './pensioner-bank-change';

describe('PensionerBankChange', () => {
  let component: PensionerBankChange;
  let fixture: ComponentFixture<PensionerBankChange>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerBankChange]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerBankChange);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
