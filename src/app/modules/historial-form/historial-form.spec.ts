import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialForm } from './historial-form';

describe('HistorialForm', () => {
  let component: HistorialForm;
  let fixture: ComponentFixture<HistorialForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorialForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorialForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
