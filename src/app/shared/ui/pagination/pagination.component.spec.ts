import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { PaginationComponent } from './pagination.component';
import { SelectComponent } from '../select/select.component';

describe('PaginationComponent', () => {
  let fixture: ComponentFixture<PaginationComponent>;
  let component: PaginationComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PaginationComponent],
    });

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('page', 2);
    fixture.componentRef.setInput('pageSize', 5);
    fixture.componentRef.setInput('totalItems', 11);

    fixture.detectChanges();
  });

  function buttons(): HTMLButtonElement[] {
    return fixture.debugElement.queryAll(By.css('button')).map((de) => de.nativeElement);
  }

  it('computes the total number of pages', () => {
    expect(component.totalPages()).toBe(3);
  });

  it('renders the current pagination state', () => {
    const text = fixture.nativeElement.textContent;

    expect(text).toContain('11');
    expect(text).toContain('2');
    expect(text).toContain('3');
  });

  it('emits the next page', () => {
    const emit = vi.spyOn(component.pageChange, 'emit');

    buttons()[1].click();

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith(3);
  });

  it('does not emit the next page when already on the last page', () => {
    fixture.componentRef.setInput('page', 3);
    fixture.detectChanges();

    const emit = vi.spyOn(component.pageChange, 'emit');

    buttons()[1].click();

    expect(emit).not.toHaveBeenCalled();
  });

  it('emits the previous page', () => {
    const emit = vi.spyOn(component.pageChange, 'emit');

    buttons()[0].click();

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith(1);
  });

  it('does not emit the previous page when already on the first page', () => {
    fixture.componentRef.setInput('page', 1);

    fixture.detectChanges();

    const emit = vi.spyOn(component.pageChange, 'emit');

    buttons()[0].click();

    expect(emit).not.toHaveBeenCalled();
  });

  it('forwards page size changes from the select component', () => {
    const emit = vi.spyOn(component.pageSizeChange, 'emit');

    const select = fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;

    select.valueChange.emit('20');

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith(20);
  });
});
