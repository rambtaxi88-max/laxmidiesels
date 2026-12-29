import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElectricMotors } from './electric-motors';

describe('ElectricMotors', () => {
  let component: ElectricMotors;
  let fixture: ComponentFixture<ElectricMotors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectricMotors],
    }).compileComponents();

    fixture = TestBed.createComponent(ElectricMotors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
