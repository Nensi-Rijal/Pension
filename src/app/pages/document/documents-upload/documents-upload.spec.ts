import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentsUpload } from './documents-upload';

describe('DocumentsUpload', () => {
  let component: DocumentsUpload;
  let fixture: ComponentFixture<DocumentsUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentsUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentsUpload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
