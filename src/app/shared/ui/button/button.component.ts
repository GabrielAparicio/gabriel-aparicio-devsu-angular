import { Component, computed, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ButtonVariant } from '../ui.types';

@Component({
  selector: 'ui-button',
  imports: [NgClass],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input(false);
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly clicked = output<void>();

  readonly classes = computed(() => ({
    primary: this.variant() === 'primary',
    secondary: this.variant() === 'secondary',
    ghost: this.variant() === 'ghost',
    danger: this.variant() === 'danger',
  }));

  onClick() {
    if (this.disabled()) {
      return;
    }

    this.clicked.emit();
  }
}
