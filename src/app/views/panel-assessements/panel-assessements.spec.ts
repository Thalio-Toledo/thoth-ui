import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelAssessements } from './panel-assessements';

describe('PanelAssessements', () => {
  let component: PanelAssessements;
  let fixture: ComponentFixture<PanelAssessements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelAssessements],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelAssessements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
