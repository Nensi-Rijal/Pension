import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerDataEdit } from './pensioner-data-edit';

describe('PensionerDataEdit', () => {
  let component: PensionerDataEdit;
  let fixture: ComponentFixture<PensionerDataEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerDataEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerDataEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
