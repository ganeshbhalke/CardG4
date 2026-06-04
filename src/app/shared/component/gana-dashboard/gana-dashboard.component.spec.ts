import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GanaDashboardComponent } from './gana-dashboard.component';

describe('GanaDashboardComponent', () => {
  let component: GanaDashboardComponent;
  let fixture: ComponentFixture<GanaDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GanaDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GanaDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
