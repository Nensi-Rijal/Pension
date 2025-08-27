import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoreReports } from './more-reports';

describe('MoreReports', () => {
  let component: MoreReports;
  let fixture: ComponentFixture<MoreReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreReports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoreReports);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
