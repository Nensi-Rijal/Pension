import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankBranchDefine } from './bank-branch-define';

describe('BankBranchDefine', () => {
  let component: BankBranchDefine;
  let fixture: ComponentFixture<BankBranchDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankBranchDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankBranchDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
