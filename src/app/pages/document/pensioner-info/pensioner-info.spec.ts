import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerInfo } from './pensioner-info';

describe('PensionerInfo', () => {
  let component: PensionerInfo;
  let fixture: ComponentFixture<PensionerInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
