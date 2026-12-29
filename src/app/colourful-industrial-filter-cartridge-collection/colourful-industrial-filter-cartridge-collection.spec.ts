import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColourfulIndustrialFilterCartridgeCollection } from './colourful-industrial-filter-cartridge-collection';

describe('ColourfulIndustrialFilterCartridgeCollection', () => {
  let component: ColourfulIndustrialFilterCartridgeCollection;
  let fixture: ComponentFixture<ColourfulIndustrialFilterCartridgeCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColourfulIndustrialFilterCartridgeCollection],
    }).compileComponents();

    fixture = TestBed.createComponent(ColourfulIndustrialFilterCartridgeCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
