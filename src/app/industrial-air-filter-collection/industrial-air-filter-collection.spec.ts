import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialAirFilterCollection } from './industrial-air-filter-collection';

describe('IndustrialAirFilterCollection', () => {
  let component: IndustrialAirFilterCollection;
  let fixture: ComponentFixture<IndustrialAirFilterCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialAirFilterCollection],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialAirFilterCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
