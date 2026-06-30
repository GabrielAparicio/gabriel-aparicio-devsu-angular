import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductsQueryState {
  readonly searchTerm = signal('');
  readonly pageSize = signal(5);
  readonly currentPage = signal(1);

  setSearchTerm(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  setPageSize(value: number): void {
    this.pageSize.set(value);
    this.currentPage.set(1);
  }

  setCurrentPage(page: number): void {
    this.currentPage.set(page);
  }
}
