import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerRelationDefine } from './pensioner-relation-define';

describe('PensionerRelationDefine', () => {
  let component: PensionerRelationDefine;
  let fixture: ComponentFixture<PensionerRelationDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerRelationDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerRelationDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
