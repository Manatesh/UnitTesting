import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';
import { By } from '@angular/platform-browser';

describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CounterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should start with count = 0', () => {
    expect(component.count).toBe(0);
  });

  it('should increment count when + button clicked', () => {
    const button = fixture.debugElement.query(By.css('button:first-child'));
    button.triggerEventHandler('click', null);
    fixture.detectChanges();
    expect(component.count).toBe(1);
  });

  it('should decrement count when - button clicked', () => {
    const button = fixture.debugElement.query(By.css('button:last-child'));
    button.triggerEventHandler('click', null);
    fixture.detectChanges();
    expect(component.count).toBe(-1);
  });

  it('should render count in template', () => {
    component.count = 5;
    fixture.detectChanges();
    const span = fixture.debugElement.query(By.css('span')).nativeElement;
    expect(span.textContent).toContain('5');
  });
});
