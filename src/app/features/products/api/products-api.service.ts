import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  CreateProductDto,
  ProductResponseDto,
  ProductsResponseDto,
  UpdateProductDto,
  DeleteProductResponseDto,
  ProductDto,
} from './products-api.types';
import { injectApiConfig } from '../../../core/api/api.config';

@Injectable({
  providedIn: 'root',
})
export class ProductsApiService {
  private readonly http = inject(HttpClient);
  private readonly apiConfig = injectApiConfig();

  private readonly baseUrl = `${this.apiConfig.urls.BASE_URL}${this.apiConfig.urls.PRODUCTS_ENDPOINT}`;
  private readonly verificationUrl = `${this.apiConfig.urls.BASE_URL}${this.apiConfig.urls.PRODUCT_VERIFICATION_ENDPOINT}`;

  getProducts(): Promise<ProductsResponseDto> {
    return firstValueFrom(this.http.get<ProductsResponseDto>(this.baseUrl));
  }

  getProduct(id: string): Promise<ProductDto> {
    return firstValueFrom(this.http.get<ProductDto>(`${this.baseUrl}/${id}`));
  }

  createProduct(body: CreateProductDto): Promise<ProductResponseDto> {
    return firstValueFrom(this.http.post<ProductResponseDto>(this.baseUrl, body));
  }

  updateProduct(id: string, body: UpdateProductDto): Promise<ProductResponseDto> {
    return firstValueFrom(this.http.put<ProductResponseDto>(`${this.baseUrl}/${id}`, body));
  }

  deleteProduct(id: string): Promise<DeleteProductResponseDto> {
    return firstValueFrom(this.http.delete<DeleteProductResponseDto>(`${this.baseUrl}/${id}`));
  }

  verifyProductId(id: string): Promise<boolean> {
    return firstValueFrom(this.http.get<boolean>(`${this.verificationUrl}/${id}`));
  }
}
