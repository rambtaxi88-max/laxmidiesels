import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialOilandCartridgeFilters } from './industrial-oiland-cartridge-filters';

describe('IndustrialOilandCartridgeFilters', () => {
  let component: IndustrialOilandCartridgeFilters;
  let fixture: ComponentFixture<IndustrialOilandCartridgeFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialOilandCartridgeFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialOilandCartridgeFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
