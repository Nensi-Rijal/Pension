import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistrictTransEdit } from './district-trans-edit';

describe('DistrictTransEdit', () => {
  let component: DistrictTransEdit;
  let fixture: ComponentFixture<DistrictTransEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DistrictTransEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DistrictTransEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
