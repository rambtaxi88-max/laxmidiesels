import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AirCompressorRadiatorCooler } from './air-compressor-radiator-cooler';

describe('AirCompressorRadiatorCooler', () => {
  let component: AirCompressorRadiatorCooler;
  let fixture: ComponentFixture<AirCompressorRadiatorCooler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AirCompressorRadiatorCooler],
    }).compileComponents();

    fixture = TestBed.createComponent(AirCompressorRadiatorCooler);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
