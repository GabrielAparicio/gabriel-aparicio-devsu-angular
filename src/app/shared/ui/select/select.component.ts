import { Component, input, output } from '@angular/core';
import { SelectOption } from '../ui.types';

@Component({
  selector: 'ui-select',
  templateUrl: './select.component.html',
  styleUrl: './select.component.css',
})
export class SelectComponent {
  readonly options = input<SelectOption[]>([]);
  readonly value = input<string>('');
  readonly valueChange = output<string>();

  onChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.valueChange.emit(value);
  }
}
