import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClusteredCylindricalAirFilters } from './clustered-cylindrical-air-filters';

describe('ClusteredCylindricalAirFilters', () => {
  let component: ClusteredCylindricalAirFilters;
  let fixture: ComponentFixture<ClusteredCylindricalAirFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClusteredCylindricalAirFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(ClusteredCylindricalAirFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
