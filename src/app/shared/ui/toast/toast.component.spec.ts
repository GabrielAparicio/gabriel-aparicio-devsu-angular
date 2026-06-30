import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastComponent, Toast } from './toast.component';

describe('ToastComponent', () => {
  let fixture: ComponentFixture<ToastComponent>;
  let component: ToastComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToastComponent],
    });

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
  });

  function setToast(toast: Toast) {
    fixture.componentRef.setInput('toast', toast);
    fixture.detectChanges();
  }

  it('renders a success toast', () => {
    setToast({
      id: '1',
      type: 'success',
      message: 'Product created successfully',
    });

    const article: HTMLElement = fixture.debugElement.query(By.css('.toast')).nativeElement;

    expect(article.classList.contains('toast-success')).toBe(true);
    expect(article.classList.contains('toast-error')).toBe(false);

    expect(fixture.debugElement.query(By.css('.toast-icon')).nativeElement.textContent.trim()).toBe(
      '✓',
    );

    expect(
      fixture.debugElement.query(By.css('.toast-message')).nativeElement.textContent.trim(),
    ).toBe('Product created successfully');
  });

  it('renders an error toast', () => {
    setToast({
      id: '2',
      type: 'error',
      message: 'Unable to delete product',
    });

    const article: HTMLElement = fixture.debugElement.query(By.css('.toast')).nativeElement;

    expect(article.classList.contains('toast-error')).toBe(true);
    expect(article.classList.contains('toast-success')).toBe(false);

    expect(fixture.debugElement.query(By.css('.toast-icon')).nativeElement.textContent.trim()).toBe(
      '✕',
    );

    expect(
      fixture.debugElement.query(By.css('.toast-message')).nativeElement.textContent.trim(),
    ).toBe('Unable to delete product');
  });

  it('emits dismissed when the close button is clicked', () => {
    setToast({
      id: '1',
      type: 'success',
      message: 'Saved',
    });

    const emit = vi.spyOn(component.dismissed, 'emit');

    const button: HTMLButtonElement = fixture.debugElement.query(
      By.css('.toast-close'),
    ).nativeElement;

    button.click();

    expect(emit).toHaveBeenCalledOnce();
  });

  it('renders the correct accessibility attributes', () => {
    setToast({
      id: '1',
      type: 'success',
      message: 'Saved',
    });

    const article: HTMLElement = fixture.debugElement.query(By.css('.toast')).nativeElement;
    const button: HTMLButtonElement = fixture.debugElement.query(
      By.css('.toast-close'),
    ).nativeElement;

    expect(article.getAttribute('role')).toBe('alert');
    expect(article.getAttribute('aria-live')).toBe('polite');
    expect(button.getAttribute('aria-label')).toBe('Dismiss notification');
  });
});
