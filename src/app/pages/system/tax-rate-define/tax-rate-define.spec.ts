import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxRateDefine } from './tax-rate-define';

describe('TaxRateDefine', () => {
  let component: TaxRateDefine;
  let fixture: ComponentFixture<TaxRateDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxRateDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxRateDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
