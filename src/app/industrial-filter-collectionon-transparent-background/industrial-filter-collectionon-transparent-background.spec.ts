import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialFilterCollectiononTransparentBackground } from './industrial-filter-collectionon-transparent-background';

describe('IndustrialFilterCollectiononTransparentBackground', () => {
  let component: IndustrialFilterCollectiononTransparentBackground;
  let fixture: ComponentFixture<IndustrialFilterCollectiononTransparentBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialFilterCollectiononTransparentBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialFilterCollectiononTransparentBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
