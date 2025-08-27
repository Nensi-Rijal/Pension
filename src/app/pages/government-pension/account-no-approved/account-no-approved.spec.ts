import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountNoApproved } from './account-no-approved';

describe('AccountNoApproved', () => {
  let component: AccountNoApproved;
  let fixture: ComponentFixture<AccountNoApproved>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountNoApproved]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountNoApproved);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
