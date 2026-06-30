import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductRowMenuComponent } from './product-row-menu.component';
import { DropdownMenuComponent } from '../../../../shared/ui';

describe('ProductRowMenuComponent', () => {
  let fixture: ComponentFixture<ProductRowMenuComponent>;
  let component: ProductRowMenuComponent;
  let dropdown: DropdownMenuComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductRowMenuComponent],
    });

    fixture = TestBed.createComponent(ProductRowMenuComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

    dropdown = fixture.debugElement.query(By.directive(DropdownMenuComponent)).componentInstance;
  });

  it('passes the available menu items to the dropdown', () => {
    expect(dropdown.items()).toEqual([
      expect.objectContaining({
        id: 'edit',
        label: 'Edit',
      }),
      expect.objectContaining({
        id: 'delete',
        label: 'Delete',
      }),
    ]);
  });

  it('emits editItem when the Edit action is selected', () => {
    const emit = vi.spyOn(component.editItem, 'emit');

    dropdown.itemSelected.emit('edit');

    expect(emit).toHaveBeenCalledOnce();
  });

  it('emits deleteItem when the Delete action is selected', () => {
    const emit = vi.spyOn(component.deleteItem, 'emit');

    dropdown.itemSelected.emit('delete');

    expect(emit).toHaveBeenCalledOnce();
  });

  it('ignores unknown actions', () => {
    const editEmit = vi.spyOn(component.editItem, 'emit');
    const deleteEmit = vi.spyOn(component.deleteItem, 'emit');

    dropdown.itemSelected.emit('unknown');

    expect(editEmit).not.toHaveBeenCalled();
    expect(deleteEmit).not.toHaveBeenCalled();
  });
});
