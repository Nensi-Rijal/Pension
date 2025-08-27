import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountNoUpdate } from './account-no-update';

describe('AccountNoUpdate', () => {
  let component: AccountNoUpdate;
  let fixture: ComponentFixture<AccountNoUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountNoUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountNoUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
