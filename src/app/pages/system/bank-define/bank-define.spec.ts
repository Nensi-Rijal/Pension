import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankDefine } from './bank-define';

describe('BankDefine', () => {
  let component: BankDefine;
  let fixture: ComponentFixture<BankDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
