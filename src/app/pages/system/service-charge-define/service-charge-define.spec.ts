import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceChargeDefine } from './service-charge-define';

describe('ServiceChargeDefine', () => {
  let component: ServiceChargeDefine;
  let fixture: ComponentFixture<ServiceChargeDefine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceChargeDefine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceChargeDefine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
