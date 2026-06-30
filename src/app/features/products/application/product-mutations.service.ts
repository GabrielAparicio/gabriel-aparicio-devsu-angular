import { inject, Injectable } from '@angular/core';
import { ProductsApiService } from '../api/products-api.service';
import { ProductMapper } from '../domain/product.mapper';
import { ProductsResource } from './products.resource';
import { Product } from '../domain/product.model';
import { MutationResult } from './mutation-result.types';
import { ApiErrorMapper } from '../../../core/api/api-error-mapper';
import { ProductDto, UpdateProductDto } from '../api/products-api.types';

@Injectable({
  providedIn: 'root',
})
export class ProductMutationsService {
  private readonly api = inject(ProductsApiService);
  private readonly productsResource = inject(ProductsResource);
  private readonly errorMapper = inject(ApiErrorMapper);

  async create(body: Product): Promise<MutationResult<ProductDto>> {
    try {
      const response = await this.api.createProduct(ProductMapper.toCreateProductDto(body));

      this.productsResource.reload();

      return {
        success: true,
        data: response.data,
        message: response.message,
      };
    } catch (error) {
      return {
        success: false,
        ...this.errorMapper.map(error),
      };
    }
  }

  async update(id: string, body: Product): Promise<MutationResult<UpdateProductDto>> {
    try {
      const response = await this.api.updateProduct(id, ProductMapper.toUpdateProductDto(body));

      this.productsResource.reload();

      return {
        success: true,
        data: response.data,
        message: response.message,
      };
    } catch (error) {
      return {
        success: false,
        ...this.errorMapper.map(error),
      };
    }
  }

  async delete(id: string): Promise<MutationResult<void>> {
    try {
      const response = await this.api.deleteProduct(id);

      this.productsResource.reload();

      return {
        success: true,
        message: response.message,
      };
    } catch (error) {
      return {
        success: false,
        ...this.errorMapper.map(error),
      };
    }
  }
}
