import { computed, inject, Injectable, resource } from '@angular/core';
import { Product } from '../domain/product.model';
import { ProductMapper } from '../domain/product.mapper';
import { ProductsApiService } from '../api/products-api.service';
import { ProductsQueryState } from './product-query';

@Injectable({
  providedIn: 'root',
})
export class ProductsResource {
  private readonly api = inject(ProductsApiService);
  private readonly query = inject(ProductsQueryState);

  readonly productsResource = resource({
    loader: async () => {
      const response = await this.api.getProducts();

      return response.data.map(ProductMapper.toDomain);
    },
  });

  readonly products = computed<Product[]>(() => this.productsResource.value() ?? []);

  readonly filteredProducts = computed(() => {
    const products = this.products();
    const search = this.query.searchTerm().trim().toLowerCase();

    if (!search) {
      return products;
    }

    return products.filter((product) => product.name.toLowerCase().includes(search));
  });

  readonly totalProducts = computed(() => this.filteredProducts().length);

  readonly totalPages = computed(() => {
    const total = this.totalProducts();
    const size = this.query.pageSize();

    return Math.max(1, Math.ceil(total / size));
  });

  readonly paginatedProducts = computed(() => {
    const products = this.filteredProducts();
    const page = this.query.currentPage();
    const pageSize = this.query.pageSize();
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return products.slice(start, end);
  });

  reload(): void {
    this.productsResource.reload();
  }
}
