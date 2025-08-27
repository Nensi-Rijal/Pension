import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainPensionerRegistration } from './main-pensioner-registration';

describe('MainPensionerRegistration', () => {
  let component: MainPensionerRegistration;
  let fixture: ComponentFixture<MainPensionerRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPensionerRegistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainPensionerRegistration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
