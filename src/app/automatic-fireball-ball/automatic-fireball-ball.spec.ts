import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutomaticFireballBall } from './automatic-fireball-ball';

describe('AutomaticFireballBall', () => {
  let component: AutomaticFireballBall;
  let fixture: ComponentFixture<AutomaticFireballBall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutomaticFireballBall],
    }).compileComponents();

    fixture = TestBed.createComponent(AutomaticFireballBall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
