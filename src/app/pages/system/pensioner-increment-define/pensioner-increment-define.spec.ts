import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerIncrementDefine } from './pensioner-increment-define';

describe('PensionerIncrementDefine', () => {
  let component: PensionerIncrementDefine;
  let fixture: ComponentFixture<PensionerIncrementDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerIncrementDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerIncrementDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
