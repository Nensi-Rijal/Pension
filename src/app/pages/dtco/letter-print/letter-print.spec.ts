import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LetterPrint } from './letter-print';

describe('LetterPrint', () => {
  let component: LetterPrint;
  let fixture: ComponentFixture<LetterPrint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LetterPrint]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LetterPrint);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
