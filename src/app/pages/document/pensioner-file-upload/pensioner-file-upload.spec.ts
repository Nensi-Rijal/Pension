import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerFileUpload } from './pensioner-file-upload';

describe('PensionerFileUpload', () => {
  let component: PensionerFileUpload;
  let fixture: ComponentFixture<PensionerFileUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerFileUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerFileUpload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
