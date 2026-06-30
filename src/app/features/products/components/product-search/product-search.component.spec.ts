import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';

import { ProductSearchComponent } from './product-search.component';
import { ProductsQueryState } from '../../application/product-query';
import { InputComponent } from '../../../../shared/ui';

describe('ProductSearchComponent', () => {
  let fixture: ComponentFixture<ProductSearchComponent>;
  let queryState: ProductsQueryState;

  beforeEach(() => {
    vi.useFakeTimers();

    TestBed.configureTestingModule({
      imports: [ProductSearchComponent],
      providers: [ProductsQueryState],
    });

    fixture = TestBed.createComponent(ProductSearchComponent);
    queryState = TestBed.inject(ProductsQueryState);

    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the search input', () => {
    const input = fixture.debugElement.query(By.directive(InputComponent))
      .componentInstance as InputComponent;

    expect(input.placeholder()).toBe('Buscar producto...');
    expect(input.value()).toBe('');
  });

  it('updates the query state after the debounce interval', () => {
    const spy = vi.spyOn(queryState, 'setSearchTerm');

    const input = fixture.debugElement.query(By.directive(InputComponent))
      .componentInstance as InputComponent;

    input.valueChange.emit('Angular');

    fixture.detectChanges();

    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(299);

    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(spy).toHaveBeenCalledOnce();
    expect(spy).toHaveBeenCalledWith('Angular');
  });

  it('debounces consecutive input changes', () => {
    const spy = vi.spyOn(queryState, 'setSearchTerm');

    const input = fixture.debugElement.query(By.directive(InputComponent))
      .componentInstance as InputComponent;

    input.valueChange.emit('A');
    fixture.detectChanges();

    vi.advanceTimersByTime(100);

    input.valueChange.emit('An');
    fixture.detectChanges();

    vi.advanceTimersByTime(100);

    input.valueChange.emit('Angular');
    fixture.detectChanges();

    vi.advanceTimersByTime(299);

    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(spy).toHaveBeenCalledOnce();
    expect(spy).toHaveBeenCalledWith('Angular');
  });

  it('updates the local search signal immediately', () => {
    const input = fixture.debugElement.query(By.directive(InputComponent))
      .componentInstance as InputComponent;

    input.valueChange.emit('Products');

    fixture.detectChanges();

    expect(fixture.componentInstance.search()).toBe('Products');
  });
});
