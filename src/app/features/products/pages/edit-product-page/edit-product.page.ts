import { Component, input, inject, resource, computed } from '@angular/core';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { SkeletonComponent } from '../../../../shared/ui';
import { ProductsApiService } from '../../api/products-api.service';
import { ProductMapper } from '../../domain/product.mapper';
import { NotFoundComponent } from '../../components/not-found/not-found.component';

@Component({
  imports: [ProductFormComponent, SkeletonComponent, NotFoundComponent],
  templateUrl: './edit-product.page.html',
  styleUrl: './edit-product.page.css',
})
export class EditProductPage {
  readonly id = input.required<string>();
  readonly api = inject(ProductsApiService);

  readonly productResource = resource({
    params: () => this.id(),

    loader: async ({ params: productId }) => {
      if (!productId) {
        return undefined;
      }

      const response = await this.api.getProduct(productId);

      return ProductMapper.toDomain(response);
    },
  });

  readonly product = computed(() => this.productResource.value());
  readonly isLoading = this.productResource.isLoading;
  readonly error = this.productResource.error;
}
