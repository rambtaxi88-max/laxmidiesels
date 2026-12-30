import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialFilterCollectionDisplay } from './industrial-filter-collection-display';

describe('IndustrialFilterCollectionDisplay', () => {
  let component: IndustrialFilterCollectionDisplay;
  let fixture: ComponentFixture<IndustrialFilterCollectionDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialFilterCollectionDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialFilterCollectionDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
