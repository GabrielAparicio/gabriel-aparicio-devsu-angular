import { Component, computed, input, output } from '@angular/core';
import { SelectComponent } from '../select/select.component';

@Component({
  selector: 'ui-pagination',
  imports: [SelectComponent],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css',
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly totalItems = input.required<number>();
  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();

  readonly totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  next() {
    if (this.page() < this.totalPages()) {
      this.pageChange.emit(this.page() + 1);
    }
  }

  previous() {
    if (this.page() > 1) {
      this.pageChange.emit(this.page() - 1);
    }
  }
}
