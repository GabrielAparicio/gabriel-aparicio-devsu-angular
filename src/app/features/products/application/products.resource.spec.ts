import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductsApiService } from '../api/products-api.service';
import { Product } from '../domain/product.model';
import { ProductsQueryState } from './product-query';
import { ProductsResource } from './products.resource';

describe('ProductsResource', () => {
  let resource: ProductsResource;
  let query: ProductsQueryState;

  const products: Product[] = [
    {
      id: '1',
      name: 'Alpha',
      description: 'desc',
      logo: 'logo',
      dateRelease: '2025-01-01',
      dateRevision: '2026-01-01',
    },
    {
      id: '2',
      name: 'Beta',
      description: 'desc',
      logo: 'logo',
      dateRelease: '2025-02-01',
      dateRevision: '2026-02-01',
    },
    {
      id: '3',
      name: 'Gamma',
      description: 'desc',
      logo: 'logo',
      dateRelease: '2025-03-01',
      dateRevision: '2026-03-01',
    },
  ];

  beforeEach(() => {
    query = new ProductsQueryState();

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ProductsResource,
        { provide: ProductsApiService, useValue: {} },
        { provide: ProductsQueryState, useValue: query },
      ],
    });

    resource = TestBed.inject(ProductsResource);

    Object.defineProperty(resource, 'productsResource', {
      value: {
        value: () => products,
        reload: vi.fn(),
      },
    });
  });

  it('returns all products when the search term is empty', () => {
    expect(resource.products()).toEqual(products);
    expect(resource.filteredProducts()).toEqual(products);
    expect(resource.totalProducts()).toBe(3);
  });

  it('filters products by name (case insensitive)', () => {
    query.setSearchTerm('alp');

    expect(resource.filteredProducts()).toEqual([products[0]]);
    expect(resource.totalProducts()).toBe(1);
  });

  it('paginates products', () => {
    query.setPageSize(2);
    query.setCurrentPage(2);

    expect(resource.paginatedProducts()).toEqual([products[2]]);
  });

  it('computes the total number of pages', () => {
    query.setPageSize(2);

    expect(resource.totalPages()).toBe(2);
  });

  it('returns an empty array when the current page is out of range', () => {
    query.setPageSize(2);
    query.setCurrentPage(10);

    expect(resource.paginatedProducts()).toEqual([]);
  });

  it('delegates reload to the underlying resource', () => {
    const reload = vi.fn();

    Object.defineProperty(resource, 'productsResource', {
      value: {
        value: () => products,
        reload,
      },
    });

    resource.reload();

    expect(reload).toHaveBeenCalledOnce();
  });
});
