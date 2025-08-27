import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchUserTransfer } from './branch-user-transfer';

describe('BranchUserTransfer', () => {
  let component: BranchUserTransfer;
  let fixture: ComponentFixture<BranchUserTransfer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchUserTransfer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchUserTransfer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
