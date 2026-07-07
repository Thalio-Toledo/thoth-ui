import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelDevelopers } from './panel-developers';

describe('PanelDevelopers', () => {
  let component: PanelDevelopers;
  let fixture: ComponentFixture<PanelDevelopers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelDevelopers],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelDevelopers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
