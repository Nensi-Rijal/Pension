import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionDate } from './transaction-date';

describe('TransactionDate', () => {
  let component: TransactionDate;
  let fixture: ComponentFixture<TransactionDate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionDate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactionDate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
