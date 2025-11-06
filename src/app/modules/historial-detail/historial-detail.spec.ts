import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialDetail } from './historial-detail';

describe('HistorialDetail', () => {
  let component: HistorialDetail;
  let fixture: ComponentFixture<HistorialDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorialDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorialDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
