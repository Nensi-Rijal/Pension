import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAccountUpdate } from './bank-account-update';

describe('BankAccountUpdate', () => {
  let component: BankAccountUpdate;
  let fixture: ComponentFixture<BankAccountUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAccountUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankAccountUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
