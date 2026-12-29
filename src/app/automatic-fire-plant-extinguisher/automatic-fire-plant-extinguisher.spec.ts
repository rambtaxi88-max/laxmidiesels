import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutomaticFirePlantExtinguisher } from './automatic-fire-plant-extinguisher';

describe('AutomaticFirePlantExtinguisher', () => {
  let component: AutomaticFirePlantExtinguisher;
  let fixture: ComponentFixture<AutomaticFirePlantExtinguisher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutomaticFirePlantExtinguisher],
    }).compileComponents();

    fixture = TestBed.createComponent(AutomaticFirePlantExtinguisher);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
