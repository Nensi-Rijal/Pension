import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerPresence } from './pensioner-presence';

describe('PensionerPresence', () => {
  let component: PensionerPresence;
  let fixture: ComponentFixture<PensionerPresence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerPresence]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerPresence);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
