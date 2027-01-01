import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpinOnEngineOilFilters } from './spin-on-engine-oil-filters';

describe('SpinOnEngineOilFilters', () => {
  let component: SpinOnEngineOilFilters;
  let fixture: ComponentFixture<SpinOnEngineOilFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpinOnEngineOilFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(SpinOnEngineOilFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
