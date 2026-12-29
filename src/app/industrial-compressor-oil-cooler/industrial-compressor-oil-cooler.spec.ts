import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialCompressorOilCooler } from './industrial-compressor-oil-cooler';

describe('IndustrialCompressorOilCooler', () => {
  let component: IndustrialCompressorOilCooler;
  let fixture: ComponentFixture<IndustrialCompressorOilCooler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialCompressorOilCooler],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialCompressorOilCooler);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
