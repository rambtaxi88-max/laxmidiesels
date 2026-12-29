import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialMetalFilterCartridgeCollection } from './industrial-metal-filter-cartridge-collection';

describe('IndustrialMetalFilterCartridgeCollection', () => {
  let component: IndustrialMetalFilterCartridgeCollection;
  let fixture: ComponentFixture<IndustrialMetalFilterCartridgeCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialMetalFilterCartridgeCollection],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialMetalFilterCartridgeCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
