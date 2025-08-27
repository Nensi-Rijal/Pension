import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerStatusDefine } from './pensioner-status-define';

describe('PensionerStatusDefine', () => {
  let component: PensionerStatusDefine;
  let fixture: ComponentFixture<PensionerStatusDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerStatusDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerStatusDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
