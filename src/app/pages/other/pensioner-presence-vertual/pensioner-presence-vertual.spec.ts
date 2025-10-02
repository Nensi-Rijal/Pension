import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerPresenceVertual } from './pensioner-presence-vertual';

describe('PensionerPresenceVertual', () => {
  let component: PensionerPresenceVertual;
  let fixture: ComponentFixture<PensionerPresenceVertual>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerPresenceVertual]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerPresenceVertual);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
