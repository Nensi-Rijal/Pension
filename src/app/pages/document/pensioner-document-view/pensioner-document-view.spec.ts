import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensionerDocumentView } from './pensioner-document-view';

describe('PensionerDocumentView', () => {
  let component: PensionerDocumentView;
  let fixture: ComponentFixture<PensionerDocumentView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensionerDocumentView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensionerDocumentView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
