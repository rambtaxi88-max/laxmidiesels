import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CopperFinnedHeatExchanger } from './copper-finned-heat-exchanger';

describe('CopperFinnedHeatExchanger', () => {
  let component: CopperFinnedHeatExchanger;
  let fixture: ComponentFixture<CopperFinnedHeatExchanger>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CopperFinnedHeatExchanger],
    }).compileComponents();

    fixture = TestBed.createComponent(CopperFinnedHeatExchanger);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
