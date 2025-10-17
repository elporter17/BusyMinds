import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageTestPage } from './image-test.page';

describe('ImageTestPage', () => {
  let component: ImageTestPage;
  let fixture: ComponentFixture<ImageTestPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ImageTestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
