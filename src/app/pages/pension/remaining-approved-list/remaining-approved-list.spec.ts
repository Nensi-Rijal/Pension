import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemainingApprovedList } from './remaining-approved-list';

describe('RemainingApprovedList', () => {
  let component: RemainingApprovedList;
  let fixture: ComponentFixture<RemainingApprovedList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemainingApprovedList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemainingApprovedList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
