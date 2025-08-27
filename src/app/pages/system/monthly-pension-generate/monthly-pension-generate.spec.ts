import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyPensionGenerate } from './monthly-pension-generate';

describe('MonthlyPensionGenerate', () => {
  let component: MonthlyPensionGenerate;
  let fixture: ComponentFixture<MonthlyPensionGenerate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyPensionGenerate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyPensionGenerate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
