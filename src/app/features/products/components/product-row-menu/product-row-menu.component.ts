import { Component, output } from '@angular/core';
import { DropdownMenuComponent } from '../../../../shared/ui';

@Component({
  selector: 'app-product-row-menu',
  imports: [DropdownMenuComponent],
  templateUrl: './product-row-menu.component.html',
})
export class ProductRowMenuComponent {
  readonly editItem = output<void>();
  readonly deleteItem = output<void>();

  readonly items = [
    {
      id: 'edit',
      label: 'Edit',
      handler: () => this.editItem.emit(),
    },

    {
      id: 'delete',
      label: 'Delete',
      handler: () => this.deleteItem.emit(),
    },
  ];

  onSelect(action: string) {
    this.items.find((item) => item.id === action)?.handler();
  }
}
