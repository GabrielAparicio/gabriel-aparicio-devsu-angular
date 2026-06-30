import { Component, input, output } from '@angular/core';
import { InputType } from '../ui.types';

@Component({
  selector: 'ui-input',
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  readonly value = input('');
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly type = input<InputType>('text');
  readonly isInvalid = input(false);
  readonly valueChange = output<string>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }
}
