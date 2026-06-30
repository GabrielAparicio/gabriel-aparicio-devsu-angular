import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ModalComponent } from './modal.component';

describe('ModalComponent', () => {
  let fixture: ComponentFixture<ModalComponent>;
  let component: ModalComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalComponent],
    });

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  function backdrop(): HTMLDivElement | null {
    return fixture.debugElement.query(By.css('.backdrop'))?.nativeElement ?? null;
  }

  function modal(): HTMLDivElement | null {
    return fixture.debugElement.query(By.css('.modal'))?.nativeElement ?? null;
  }

  it('is hidden by default', () => {
    expect(backdrop()).toBeNull();
    expect(modal()).toBeNull();
  });

  it('renders when open', () => {
    fixture.componentRef.setInput('open', true);

    fixture.detectChanges();

    expect(backdrop()).not.toBeNull();
    expect(modal()).not.toBeNull();
  });

  it('emits the closed event when the backdrop is clicked', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const emit = vi.spyOn(component.closed, 'emit');

    backdrop()!.click();
    expect(emit).toHaveBeenCalledOnce();
  });

  it('does not emit the closed event when the modal content is clicked', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const emit = vi.spyOn(component.closed, 'emit');

    modal()!.click();
    expect(emit).not.toHaveBeenCalled();
  });

  it('emits the closed event when Escape is pressed while open', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const emit = vi.spyOn(component.closed, 'emit');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(emit).toHaveBeenCalledOnce();
  });

  it('does not emit the closed event when Escape is pressed while closed', () => {
    const emit = vi.spyOn(component.closed, 'emit');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(emit).not.toHaveBeenCalled();
  });
});
