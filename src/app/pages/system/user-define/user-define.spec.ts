import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDefine } from './user-define';

describe('UserDefine', () => {
  let component: UserDefine;
  let fixture: ComponentFixture<UserDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
