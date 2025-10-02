import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VertualPresenceRegister } from './vertual-presence-register';

describe('VertualPresenceRegister', () => {
  let component: VertualPresenceRegister;
  let fixture: ComponentFixture<VertualPresenceRegister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VertualPresenceRegister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VertualPresenceRegister);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
