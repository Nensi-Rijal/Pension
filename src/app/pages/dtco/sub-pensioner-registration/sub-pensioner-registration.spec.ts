import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubPensionerRegistration } from './sub-pensioner-registration';

describe('SubPensionerRegistration', () => {
  let component: SubPensionerRegistration;
  let fixture: ComponentFixture<SubPensionerRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubPensionerRegistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubPensionerRegistration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
