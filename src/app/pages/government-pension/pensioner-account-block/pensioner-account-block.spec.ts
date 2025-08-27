import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerAccountBlock } from './pensioner-account-block';

describe('PensionerAccountBlock', () => {
  let component: PensionerAccountBlock;
  let fixture: ComponentFixture<PensionerAccountBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerAccountBlock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerAccountBlock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
