import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutomaticFireDrum } from './automatic-fire-drum';

describe('AutomaticFireDrum', () => {
  let component: AutomaticFireDrum;
  let fixture: ComponentFixture<AutomaticFireDrum>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutomaticFireDrum],
    }).compileComponents();

    fixture = TestBed.createComponent(AutomaticFireDrum);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
