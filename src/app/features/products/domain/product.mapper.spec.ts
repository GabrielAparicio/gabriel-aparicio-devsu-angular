import { describe, expect, it } from 'vitest';

import { ProductMapper } from './product.mapper';
import { Product } from './product.model';
import { ProductDto, UpdateProductDto } from '../api/products-api.types';

describe('ProductMapper', () => {
  const product: Product = {
    id: 'prod-1',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    dateRelease: '2025-01-01',
    dateRevision: '2026-01-01',
  };

  const productDto: ProductDto = {
    id: 'prod-1',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
  };

  describe('toDomain', () => {
    it('should map ProductDto to Product', () => {
      expect(ProductMapper.toDomain(productDto)).toEqual(product);
    });
  });

  describe('toDto', () => {
    it('should map Product to ProductDto', () => {
      expect(ProductMapper.toDto(product)).toEqual(productDto);
    });
  });

  describe('toCreateProductDto', () => {
    it('should map Product to ProductDto for creation', () => {
      expect(ProductMapper.toCreateProductDto(product)).toEqual(productDto);
    });
  });

  describe('toUpdateProductDto', () => {
    it('should map Product to UpdateProductDto', () => {
      const expected: UpdateProductDto = {
        name: 'Example product',
        description: 'A product used in tests',
        logo: 'logo.png',
        date_release: '2025-01-01',
        date_revision: '2026-01-01',
      };

      expect(ProductMapper.toUpdateProductDto(product)).toEqual(expected);
    });

    it('should not include the id field', () => {
      const dto = ProductMapper.toUpdateProductDto(product);

      expect(dto).not.toHaveProperty('id');
    });
  });
});
