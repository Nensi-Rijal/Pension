import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyTransactionList } from './daily-transaction-list';

describe('DailyTransactionList', () => {
  let component: DailyTransactionList;
  let fixture: ComponentFixture<DailyTransactionList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyTransactionList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyTransactionList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
