import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NidAndOtherUpdate } from './nid-and-other-update';

describe('NidAndOtherUpdate', () => {
  let component: NidAndOtherUpdate;
  let fixture: ComponentFixture<NidAndOtherUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NidAndOtherUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NidAndOtherUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
