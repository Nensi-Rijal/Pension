import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerLevelDefine } from './pensioner-level-define';

describe('PensionerLevelDefine', () => {
  let component: PensionerLevelDefine;
  let fixture: ComponentFixture<PensionerLevelDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerLevelDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerLevelDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
