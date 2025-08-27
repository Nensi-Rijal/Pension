import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatuswisePensioner } from './statuswise-pensioner';

describe('StatuswisePensioner', () => {
  let component: StatuswisePensioner;
  let fixture: ComponentFixture<StatuswisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatuswisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatuswisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
