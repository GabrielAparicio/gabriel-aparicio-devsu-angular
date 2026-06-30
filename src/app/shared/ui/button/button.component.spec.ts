import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<ButtonComponent>;
  let component: ButtonComponent;
  let button: HTMLButtonElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ButtonComponent],
    });

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

    button = fixture.debugElement.query(By.css('button')).nativeElement;
  });

  it('uses the default inputs', () => {
    expect(button.type).toBe('button');
    expect(button.disabled).toBe(false);

    expect(component.classes()).toEqual({
      primary: true,
      secondary: false,
      ghost: false,
      danger: false,
    });
  });

  it('applies the correct CSS class for the selected variant', () => {
    fixture.componentRef.setInput('variant', 'danger');

    fixture.detectChanges();

    expect(component.classes()).toEqual({
      primary: false,
      secondary: false,
      ghost: false,
      danger: true,
    });

    expect(button.classList.contains('danger')).toBe(true);
  });

  it('disables the native button when disabled', () => {
    fixture.componentRef.setInput('disabled', true);

    fixture.detectChanges();

    expect(button.disabled).toBe(true);
  });

  it('emits the clicked event when the button is clicked', () => {
    const emit = vi.spyOn(component.clicked, 'emit');

    button.click();

    expect(emit).toHaveBeenCalledOnce();
  });

  it('does not emit the clicked event when disabled', () => {
    fixture.componentRef.setInput('disabled', true);

    fixture.detectChanges();

    const emit = vi.spyOn(component.clicked, 'emit');

    button.click();

    expect(emit).not.toHaveBeenCalled();
  });

  it('sets the button type', () => {
    fixture.componentRef.setInput('type', 'submit');

    fixture.detectChanges();

    expect(button.type).toBe('submit');
  });
});
