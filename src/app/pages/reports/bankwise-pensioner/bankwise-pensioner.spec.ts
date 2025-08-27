import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankwisePensioner } from './bankwise-pensioner';

describe('BankwisePensioner', () => {
  let component: BankwisePensioner;
  let fixture: ComponentFixture<BankwisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankwisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankwisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
