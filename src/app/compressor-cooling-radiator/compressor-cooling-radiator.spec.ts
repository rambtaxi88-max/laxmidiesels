import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompressorCoolingRadiator } from './compressor-cooling-radiator';

describe('CompressorCoolingRadiator', () => {
  let component: CompressorCoolingRadiator;
  let fixture: ComponentFixture<CompressorCoolingRadiator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompressorCoolingRadiator],
    }).compileComponents();

    fixture = TestBed.createComponent(CompressorCoolingRadiator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
