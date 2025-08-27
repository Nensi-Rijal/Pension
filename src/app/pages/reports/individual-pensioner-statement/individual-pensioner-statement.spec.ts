import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualPensionerStatement } from './individual-pensioner-statement';

describe('IndividualPensionerStatement', () => {
  let component: IndividualPensionerStatement;
  let fixture: ComponentFixture<IndividualPensionerStatement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndividualPensionerStatement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndividualPensionerStatement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
