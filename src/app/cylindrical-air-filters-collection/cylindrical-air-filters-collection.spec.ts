import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CylindricalAirFiltersCollection } from './cylindrical-air-filters-collection';

describe('CylindricalAirFiltersCollection', () => {
  let component: CylindricalAirFiltersCollection;
  let fixture: ComponentFixture<CylindricalAirFiltersCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CylindricalAirFiltersCollection],
    }).compileComponents();

    fixture = TestBed.createComponent(CylindricalAirFiltersCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
