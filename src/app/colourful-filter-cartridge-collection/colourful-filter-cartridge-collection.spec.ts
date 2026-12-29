import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColourfulFilterCartridgeCollection } from './colourful-filter-cartridge-collection';

describe('ColourfulFilterCartridgeCollection', () => {
  let component: ColourfulFilterCartridgeCollection;
  let fixture: ComponentFixture<ColourfulFilterCartridgeCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColourfulFilterCartridgeCollection],
    }).compileComponents();

    fixture = TestBed.createComponent(ColourfulFilterCartridgeCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
