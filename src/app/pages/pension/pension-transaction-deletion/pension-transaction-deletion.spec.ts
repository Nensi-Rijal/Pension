import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionTransactionDeletion } from './pension-transaction-deletion';

describe('PensionTransactionDeletion', () => {
  let component: PensionTransactionDeletion;
  let fixture: ComponentFixture<PensionTransactionDeletion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionTransactionDeletion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionTransactionDeletion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
