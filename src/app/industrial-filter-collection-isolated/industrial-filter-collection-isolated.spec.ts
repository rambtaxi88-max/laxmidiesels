import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndustrialFilterCollectionIsolated } from './industrial-filter-collection-isolated';

describe('IndustrialFilterCollectionIsolated', () => {
  let component: IndustrialFilterCollectionIsolated;
  let fixture: ComponentFixture<IndustrialFilterCollectionIsolated>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrialFilterCollectionIsolated],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustrialFilterCollectionIsolated);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
