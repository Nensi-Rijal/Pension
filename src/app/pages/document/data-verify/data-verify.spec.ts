import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataVerify } from './data-verify';

describe('DataVerify', () => {
  let component: DataVerify;
  let fixture: ComponentFixture<DataVerify>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataVerify]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataVerify);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
