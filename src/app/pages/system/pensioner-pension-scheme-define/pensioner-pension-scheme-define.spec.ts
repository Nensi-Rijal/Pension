import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerPensionSchemeDefine } from './pensioner-pension-scheme-define';

describe('PensionerPensionSchemeDefine', () => {
  let component: PensionerPensionSchemeDefine;
  let fixture: ComponentFixture<PensionerPensionSchemeDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerPensionSchemeDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerPensionSchemeDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
