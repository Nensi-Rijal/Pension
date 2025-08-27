import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchUserCreate } from './branch-user-create';

describe('BranchUserCreate', () => {
  let component: BranchUserCreate;
  let fixture: ComponentFixture<BranchUserCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchUserCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchUserCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
