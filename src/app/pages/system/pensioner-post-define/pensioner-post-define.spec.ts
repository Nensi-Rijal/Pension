import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerPostDefine } from './pensioner-post-define';

describe('PensionerPostDefine', () => {
  let component: PensionerPostDefine;
  let fixture: ComponentFixture<PensionerPostDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerPostDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerPostDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
