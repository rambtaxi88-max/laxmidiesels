import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HydraulicOilCooler } from './hydraulic-oil-cooler';

describe('HydraulicOilCooler', () => {
  let component: HydraulicOilCooler;
  let fixture: ComponentFixture<HydraulicOilCooler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HydraulicOilCooler],
    }).compileComponents();

    fixture = TestBed.createComponent(HydraulicOilCooler);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
