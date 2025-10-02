import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerPresenceLive } from './pensioner-presence-live';

describe('PensionerPresenceLive', () => {
  let component: PensionerPresenceLive;
  let fixture: ComponentFixture<PensionerPresenceLive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerPresenceLive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerPresenceLive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
