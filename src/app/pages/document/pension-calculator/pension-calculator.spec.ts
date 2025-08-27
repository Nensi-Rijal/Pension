import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionCalculator } from './pension-calculator';

describe('PensionCalculator', () => {
  let component: PensionCalculator;
  let fixture: ComponentFixture<PensionCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionCalculator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionCalculator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
