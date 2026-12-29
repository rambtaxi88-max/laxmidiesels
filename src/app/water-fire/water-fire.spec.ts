import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WaterFire } from './water-fire';

describe('WaterFire', () => {
  let component: WaterFire;
  let fixture: ComponentFixture<WaterFire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterFire],
    }).compileComponents();

    fixture = TestBed.createComponent(WaterFire);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
