import { Component, HostListener, signal, input, output } from '@angular/core';

export interface DropdownItem {
  id: string;
  label: string;
}

@Component({
  selector: 'ui-dropdown-menu',
  templateUrl: './dropdown-menu.component.html',
  styleUrl: './dropdown-menu.component.css',
})
export class DropdownMenuComponent {
  readonly items = input<DropdownItem[]>([]);
  readonly itemSelected = output<string>();
  readonly opened = signal(false);

  toggle() {
    this.opened.update((value) => !value);
  }

  select(itemId: string) {
    this.itemSelected.emit(itemId);
    this.opened.set(false);
  }

  @HostListener('document:click')
  close() {
    this.opened.set(false);
  }
}
