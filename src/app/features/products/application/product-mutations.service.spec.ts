import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiErrorMapper } from '../../../core/api/api-error-mapper';
import { ProductsApiService } from '../api/products-api.service';
import { Product } from '../domain/product.model';
import { ProductMutationsService } from './product-mutations.service';
import { ProductsResource } from './products.resource';

describe('ProductMutationsService', () => {
  let service: ProductMutationsService;

  const api = {
    createProduct: vi.fn(),
    updateProduct: vi.fn(),
    deleteProduct: vi.fn(),
  };

  const productsResource = {
    reload: vi.fn(),
  };

  const product: Product = {
    id: 'prod-1',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    dateRelease: '2025-01-01',
    dateRevision: '2026-01-01',
  };

  beforeEach(() => {
    vi.clearAllMocks();

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ProductMutationsService,
        { provide: ProductsApiService, useValue: api },
        { provide: ProductsResource, useValue: productsResource },
        { provide: ApiErrorMapper, useClass: ApiErrorMapper },
      ],
    });

    service = TestBed.inject(ProductMutationsService);
  });

  describe('create', () => {
    it('creates a product and reloads the products resource', async () => {
      api.createProduct.mockResolvedValue({
        data: { id: product.id },
        message: 'created',
      });

      await expect(service.create(product)).resolves.toEqual({
        success: true,
        data: { id: product.id },
        message: 'created',
      });

      expect(api.createProduct).toHaveBeenCalledOnce();
      expect(productsResource.reload).toHaveBeenCalledOnce();
    });

    it('returns a mapped error when creation fails', async () => {
      api.createProduct.mockRejectedValue(new Error('boom'));

      await expect(service.create(product)).resolves.toEqual({
        success: false,
        code: 'UNKNOWN',
        message: 'An unexpected error occurred',
      });

      expect(productsResource.reload).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('updates a product and reloads the products resource', async () => {
      api.updateProduct.mockResolvedValue({
        data: { id: product.id },
        message: 'updated',
      });

      await expect(service.update(product.id, product)).resolves.toEqual({
        success: true,
        data: { id: product.id },
        message: 'updated',
      });

      expect(api.updateProduct).toHaveBeenCalledWith(product.id, expect.any(Object));
      expect(productsResource.reload).toHaveBeenCalledOnce();
    });

    it('returns a mapped error when update fails', async () => {
      api.updateProduct.mockRejectedValue(new Error('boom'));

      await expect(service.update(product.id, product)).resolves.toEqual({
        success: false,
        code: 'UNKNOWN',
        message: 'An unexpected error occurred',
      });

      expect(productsResource.reload).not.toHaveBeenCalled();
    });
  });

  describe('delete', () => {
    it('deletes a product and reloads the products resource', async () => {
      api.deleteProduct.mockResolvedValue({
        message: 'deleted',
      });

      await expect(service.delete(product.id)).resolves.toEqual({
        success: true,
        message: 'deleted',
      });

      expect(api.deleteProduct).toHaveBeenCalledWith(product.id);
      expect(productsResource.reload).toHaveBeenCalledOnce();
    });

    it('returns a mapped error when deletion fails', async () => {
      api.deleteProduct.mockRejectedValue(new Error('boom'));

      await expect(service.delete(product.id)).resolves.toEqual({
        success: false,
        code: 'UNKNOWN',
        message: 'An unexpected error occurred',
      });

      expect(productsResource.reload).not.toHaveBeenCalled();
    });
  });
});
