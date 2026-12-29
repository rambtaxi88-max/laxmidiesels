import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThreeCopperFinnedHeatExchangers } from './three-copper-finned-heat-exchangers';

describe('ThreeCopperFinnedHeatExchangers', () => {
  let component: ThreeCopperFinnedHeatExchangers;
  let fixture: ComponentFixture<ThreeCopperFinnedHeatExchangers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeCopperFinnedHeatExchangers],
    }).compileComponents();

    fixture = TestBed.createComponent(ThreeCopperFinnedHeatExchangers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
