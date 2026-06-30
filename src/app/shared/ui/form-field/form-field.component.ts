import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-form-field',
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.css',
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  readonly errors = input<(string | undefined)[]>([]);
  readonly required = input(false);
}
