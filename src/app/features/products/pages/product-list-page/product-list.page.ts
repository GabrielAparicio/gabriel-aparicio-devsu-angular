import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductSearchComponent } from '../../components/product-search/product-search.component';
import { ProductTableComponent } from '../../components/product-table/product-table.component';
import { ProductTableSkeletonComponent } from '../../components/product-table-skeleton/product-table-skeleton.component';
import { PaginationComponent, ButtonComponent } from '../../../../shared/ui';
import { ProductsResource } from '../../application/products.resource';
import { ProductsQueryState } from '../../application/product-query';
import { NotFoundComponent } from '../../components/not-found/not-found.component';

@Component({
  imports: [
    ProductSearchComponent,
    ProductTableComponent,
    ProductTableSkeletonComponent,
    PaginationComponent,
    ButtonComponent,
    NotFoundComponent,
  ],
  templateUrl: './product-list.page.html',
  styleUrl: './product-list.page.css',
})
export class ProductListPage {
  readonly productsResource = inject(ProductsResource);
  readonly productsQuery = inject(ProductsQueryState);
  readonly router = inject(Router);

  readonly products = this.productsResource.paginatedProducts;
  readonly totalProducts = this.productsResource.totalProducts;
  readonly isLoading = this.productsResource.productsResource.isLoading;
  readonly error = this.productsResource.productsResource.error;
  readonly pageSize = this.productsQuery.pageSize;
  readonly currentPage = this.productsQuery.currentPage;

  readonly setPageSize = this.productsQuery.setPageSize;
  readonly setCurrentPage = this.productsQuery.setCurrentPage;

  goToCreateProductPage() {
    this.router.navigate(['/products/create']);
  }

  goToEditProductPage(productId: string) {
    this.router.navigate(['/products', productId, 'edit']);
  }
}
