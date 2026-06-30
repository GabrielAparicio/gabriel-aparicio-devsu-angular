import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SelectComponent } from './select.component';
import { SelectOption } from '../ui.types';

describe('SelectComponent', () => {
  let fixture: ComponentFixture<SelectComponent>;
  let component: SelectComponent;
  let select: HTMLSelectElement;

  const options: SelectOption[] = [
    {
      label: 'Five',
      value: '5',
    },
    {
      label: 'Ten',
      value: '10',
    },
    {
      label: 'Twenty',
      value: '20',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SelectComponent],
    });

    fixture = TestBed.createComponent(SelectComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('options', options);

    fixture.detectChanges();

    select = fixture.debugElement.query(By.css('select')).nativeElement;
  });

  it('renders the provided options', () => {
    const renderedOptions = Array.from(select.options);

    expect(renderedOptions).toHaveLength(3);

    expect(renderedOptions[0].value).toBe('5');
    expect(renderedOptions[0].text).toBe('Five');

    expect(renderedOptions[1].value).toBe('10');
    expect(renderedOptions[1].text).toBe('Ten');

    expect(renderedOptions[2].value).toBe('20');
    expect(renderedOptions[2].text).toBe('Twenty');
  });

  it('renders the selected value', () => {
    fixture.componentRef.setInput('value', '10');

    fixture.detectChanges();

    expect(select.value).toBe('10');
  });

  it('emits the selected value when the selection changes', () => {
    const emit = vi.spyOn(component.valueChange, 'emit');

    select.value = '20';
    select.dispatchEvent(new Event('change'));

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith('20');
  });

  it('renders no options when none are provided', () => {
    fixture.componentRef.setInput('options', []);

    fixture.detectChanges();

    expect(select.options).toHaveLength(0);
  });
});
