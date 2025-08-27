import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypewisePensioner } from './typewise-pensioner';

describe('TypewisePensioner', () => {
  let component: TypewisePensioner;
  let fixture: ComponentFixture<TypewisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypewisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypewisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
