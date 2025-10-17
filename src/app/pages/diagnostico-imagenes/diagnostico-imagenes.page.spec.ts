import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiagnosticoImagenesPage } from './diagnostico-imagenes.page';

describe('DiagnosticoImagenesPage', () => {
  let component: DiagnosticoImagenesPage;
  let fixture: ComponentFixture<DiagnosticoImagenesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DiagnosticoImagenesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
