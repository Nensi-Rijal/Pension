import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenderwisePensioner } from './genderwise-pensioner';

describe('GenderwisePensioner', () => {
  let component: GenderwisePensioner;
  let fixture: ComponentFixture<GenderwisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenderwisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenderwisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
