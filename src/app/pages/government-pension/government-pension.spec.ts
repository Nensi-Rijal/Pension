import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GovernmentPension } from './government-pension';

describe('GovernmentPension', () => {
  let component: GovernmentPension;
  let fixture: ComponentFixture<GovernmentPension>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GovernmentPension]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GovernmentPension);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
