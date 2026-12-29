import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FireExtinguishers } from './fire-extinguishers';

describe('FireExtinguishers', () => {
  let component: FireExtinguishers;
  let fixture: ComponentFixture<FireExtinguishers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FireExtinguishers],
    }).compileComponents();

    fixture = TestBed.createComponent(FireExtinguishers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
