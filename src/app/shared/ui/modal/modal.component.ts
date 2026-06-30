import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'ui-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
})
export class ModalComponent {
  readonly open = input(false);
  readonly closed = output<void>();

  closeModal() {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) {
      this.closeModal();
    }
  }
}
