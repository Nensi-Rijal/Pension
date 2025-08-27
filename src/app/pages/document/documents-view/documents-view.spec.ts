import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentsView } from './documents-view';

describe('DocumentsView', () => {
  let component: DocumentsView;
  let fixture: ComponentFixture<DocumentsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
