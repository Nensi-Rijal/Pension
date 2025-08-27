import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PannoCitizenshipNationalId } from './panno-citizenship-national-id';

describe('PannoCitizenshipNationalId', () => {
  let component: PannoCitizenshipNationalId;
  let fixture: ComponentFixture<PannoCitizenshipNationalId>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PannoCitizenshipNationalId]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PannoCitizenshipNationalId);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
