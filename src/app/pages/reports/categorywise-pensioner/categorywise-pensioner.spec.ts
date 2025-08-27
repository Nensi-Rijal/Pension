import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorywisePensioner } from './categorywise-pensioner';

describe('CategorywisePensioner', () => {
  let component: CategorywisePensioner;
  let fixture: ComponentFixture<CategorywisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategorywisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategorywisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
