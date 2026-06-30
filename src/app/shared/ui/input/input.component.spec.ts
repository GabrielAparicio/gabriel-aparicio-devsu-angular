import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { InputComponent } from './input.component';

describe('InputComponent', () => {
  let fixture: ComponentFixture<InputComponent>;
  let component: InputComponent;
  let input: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [InputComponent],
    });

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

    input = fixture.debugElement.query(By.css('input')).nativeElement;
  });

  it('uses the default inputs', () => {
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('');
    expect(input.type).toBe('text');
    expect(input.disabled).toBe(false);
    expect(input.classList.contains('invalid-input')).toBe(false);
  });

  it('renders the provided inputs', () => {
    fixture.componentRef.setInput('value', 'Angular');
    fixture.componentRef.setInput('placeholder', 'Search products');
    fixture.componentRef.setInput('type', 'email');
    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('isInvalid', true);

    fixture.detectChanges();

    expect(input.value).toBe('Angular');
    expect(input.placeholder).toBe('Search products');
    expect(input.type).toBe('email');
    expect(input.disabled).toBe(true);
    expect(input.classList.contains('invalid-input')).toBe(true);
  });

  it('emits the input value when the user types', () => {
    const emit = vi.spyOn(component.valueChange, 'emit');

    input.value = 'Hello';

    input.dispatchEvent(new Event('input'));

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith('Hello');
  });

  it('emits an empty string when the input is cleared', () => {
    const emit = vi.spyOn(component.valueChange, 'emit');

    input.value = '';

    input.dispatchEvent(new Event('input'));

    expect(emit).toHaveBeenCalledWith('');
  });
});
