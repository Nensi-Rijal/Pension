import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dtco } from './dtco';

describe('Dtco', () => {
  let component: Dtco;
  let fixture: ComponentFixture<Dtco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dtco]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dtco);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
