import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAccountClose } from './bank-account-close';

describe('BankAccountClose', () => {
  let component: BankAccountClose;
  let fixture: ComponentFixture<BankAccountClose>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAccountClose]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankAccountClose);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
