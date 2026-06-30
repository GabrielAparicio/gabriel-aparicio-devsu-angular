import { Component, signal, effect, inject } from '@angular/core';
import { InputComponent } from '../../../../shared/ui';
import { ProductsQueryState } from '../../application/product-query';

@Component({
  selector: 'app-product-search',
  imports: [InputComponent],
  templateUrl: './product-search.component.html',
})
export class ProductSearchComponent {
  readonly search = signal('');
  private readonly productsQuery = inject(ProductsQueryState);

  constructor() {
    let timeout: ReturnType<typeof setTimeout>;

    effect(() => {
      const value = this.search();
      clearTimeout(timeout);

      timeout = setTimeout(() => {
        this.productsQuery.setSearchTerm(value);
      }, 300);
    });
  }
}
