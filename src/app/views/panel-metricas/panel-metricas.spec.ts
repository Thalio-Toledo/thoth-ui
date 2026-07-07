import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelMetricas } from './panel-metricas';

describe('PanelMetricas', () => {
  let component: PanelMetricas;
  let fixture: ComponentFixture<PanelMetricas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelMetricas],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelMetricas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
