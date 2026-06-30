import { describe, expect, it } from 'vitest';
import { ProductsQueryState } from './product-query';

describe('ProductsQueryState', () => {
  it('initializes with the default state', () => {
    const state = new ProductsQueryState();

    expect(state.searchTerm()).toBe('');
    expect(state.pageSize()).toBe(5);
    expect(state.currentPage()).toBe(1);
  });

  it('updates the search term and resets the current page', () => {
    const state = new ProductsQueryState();

    state.setCurrentPage(3);

    state.setSearchTerm('abc');

    expect(state.searchTerm()).toBe('abc');
    expect(state.currentPage()).toBe(1);
  });

  it('updates the page size and resets the current page', () => {
    const state = new ProductsQueryState();

    state.setCurrentPage(4);

    state.setPageSize(10);

    expect(state.pageSize()).toBe(10);
    expect(state.currentPage()).toBe(1);
  });

  it('updates only the current page', () => {
    const state = new ProductsQueryState();

    state.setSearchTerm('angular');
    state.setPageSize(20);

    state.setCurrentPage(3);

    expect(state.currentPage()).toBe(3);
    expect(state.searchTerm()).toBe('angular');
    expect(state.pageSize()).toBe(20);
  });
});
