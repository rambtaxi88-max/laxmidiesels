import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialAirCompressorFilterElements } from './industrial-air-compressor-filter-elements';

describe('IndustrialAirCompressorFilterElements', () => {
  let component: IndustrialAirCompressorFilterElements;
  let fixture: ComponentFixture<IndustrialAirCompressorFilterElements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialAirCompressorFilterElements],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialAirCompressorFilterElements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
