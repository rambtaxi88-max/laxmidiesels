import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialFilterCollectionOnTransparentBackground } from './industrial-filter-collection-on-transparent-background';

describe('IndustrialFilterCollectionOnTransparentBackground', () => {
  let component: IndustrialFilterCollectionOnTransparentBackground;
  let fixture: ComponentFixture<IndustrialFilterCollectionOnTransparentBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialFilterCollectionOnTransparentBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialFilterCollectionOnTransparentBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
