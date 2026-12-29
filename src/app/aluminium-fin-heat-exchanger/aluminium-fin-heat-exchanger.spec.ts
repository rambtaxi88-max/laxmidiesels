import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AluminiumFinHeatExchanger } from './aluminium-fin-heat-exchanger';

describe('AluminiumFinHeatExchanger', () => {
  let component: AluminiumFinHeatExchanger;
  let fixture: ComponentFixture<AluminiumFinHeatExchanger>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AluminiumFinHeatExchanger],
    }).compileComponents();

    fixture = TestBed.createComponent(AluminiumFinHeatExchanger);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
