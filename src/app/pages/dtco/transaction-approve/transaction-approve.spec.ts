import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionApprove } from './transaction-approve';

describe('TransactionApprove', () => {
  let component: TransactionApprove;
  let fixture: ComponentFixture<TransactionApprove>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionApprove]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactionApprove);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
