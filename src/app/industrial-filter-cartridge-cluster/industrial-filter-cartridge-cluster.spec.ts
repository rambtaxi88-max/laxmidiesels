import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialFilterCartridgeCluster } from './industrial-filter-cartridge-cluster';

describe('IndustrialFilterCartridgeCluster', () => {
  let component: IndustrialFilterCartridgeCluster;
  let fixture: ComponentFixture<IndustrialFilterCartridgeCluster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialFilterCartridgeCluster],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialFilterCartridgeCluster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
