import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerTypeDefine } from './pensioner-type-define';

describe('PensionerTypeDefine', () => {
  let component: PensionerTypeDefine;
  let fixture: ComponentFixture<PensionerTypeDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerTypeDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerTypeDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
