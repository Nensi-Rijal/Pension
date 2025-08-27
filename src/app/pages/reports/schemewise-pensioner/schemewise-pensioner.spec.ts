import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchemewisePensioner } from './schemewise-pensioner';

describe('SchemewisePensioner', () => {
  let component: SchemewisePensioner;
  let fixture: ComponentFixture<SchemewisePensioner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchemewisePensioner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchemewisePensioner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
