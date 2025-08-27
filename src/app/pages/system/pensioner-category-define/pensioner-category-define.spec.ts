import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerCategoryDefine } from './pensioner-category-define';

describe('PensionerCategoryDefine', () => {
  let component: PensionerCategoryDefine;
  let fixture: ComponentFixture<PensionerCategoryDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerCategoryDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerCategoryDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
