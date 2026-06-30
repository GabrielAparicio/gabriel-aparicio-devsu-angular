import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductTableComponent } from './product-table.component';
import { Product } from '../../domain/product.model';
import { ProductRowMenuComponent } from '../product-row-menu/product-row-menu.component';
import { ModalComponent, ButtonComponent } from '../../../../shared/ui';
import { ProductMutationsService } from '../../application/product-mutations.service';
import { ToastService } from '../../../../core/services/toast-service';

describe('ProductTableComponent', () => {
  let fixture: ComponentFixture<ProductTableComponent>;
  let component: ProductTableComponent;

  let router: {
    navigate: ReturnType<typeof vi.fn>;
  };

  let mutations: {
    delete: ReturnType<typeof vi.fn>;
  };

  let toast: {
    success: ReturnType<typeof vi.fn>;
    error: ReturnType<typeof vi.fn>;
  };

  const products: Product[] = [
    {
      id: '1',
      name: 'Product One',
      description: 'Description',
      logo: 'logo.png',
      dateRelease: '2025-01-01',
      dateRevision: '2026-01-01',
    },
  ];

  beforeEach(() => {
    router = {
      navigate: vi.fn(),
    };

    mutations = {
      delete: vi.fn(),
    };

    toast = {
      success: vi.fn(),
      error: vi.fn(),
    };

    TestBed.configureTestingModule({
      imports: [ProductTableComponent],
      providers: [
        {
          provide: Router,
          useValue: router,
        },
        {
          provide: ProductMutationsService,
          useValue: mutations,
        },
        {
          provide: ToastService,
          useValue: toast,
        },
      ],
    });

    fixture = TestBed.createComponent(ProductTableComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('products', products);

    fixture.detectChanges();
  });

  it('renders the provided products', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');

    expect(rows).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Product One');
    expect(fixture.nativeElement.textContent).toContain('Description');
    expect(fixture.nativeElement.textContent).toContain('2025-01-01');
    expect(fixture.nativeElement.textContent).toContain('2026-01-01');
  });

  it('navigates to the edit page when Edit is selected', () => {
    const menu = fixture.debugElement.query(By.directive(ProductRowMenuComponent))
      .componentInstance as ProductRowMenuComponent;

    menu.editItem.emit();

    expect(router.navigate).toHaveBeenCalledOnce();
    expect(router.navigate).toHaveBeenCalledWith(['/products', '1', 'edit']);
  });

  it('opens the delete modal when Delete is selected', () => {
    const menu = fixture.debugElement.query(By.directive(ProductRowMenuComponent))
      .componentInstance as ProductRowMenuComponent;

    menu.deleteItem.emit();

    fixture.detectChanges();

    expect(component.selectedProductId()).toBe('1');

    const modal = fixture.debugElement.query(By.directive(ModalComponent))
      .componentInstance as ModalComponent;

    expect(modal.open()).toBe(true);
  });

  it('closes the delete modal when dismissed', () => {
    component.selectedProductId.set('1');

    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.directive(ModalComponent))
      .componentInstance as ModalComponent;

    modal.closed.emit();

    expect(component.selectedProductId()).toBe('');
  });

  it('deletes the selected product and shows a success toast', async () => {
    component.selectedProductId.set('1');

    mutations.delete.mockResolvedValue({
      success: true,
      message: 'Product deleted',
    });

    fixture.detectChanges();

    const buttons = fixture.debugElement
      .queryAll(By.directive(ButtonComponent))
      .map((de) => de.componentInstance as ButtonComponent);

    buttons[1].clicked.emit();

    await fixture.whenStable();

    expect(mutations.delete).toHaveBeenCalledOnce();
    expect(mutations.delete).toHaveBeenCalledWith('1');
    expect(toast.success).toHaveBeenCalledWith('Product deleted');
    expect(toast.error).not.toHaveBeenCalled();
  });

  it('shows an error toast when deletion fails', async () => {
    component.selectedProductId.set('1');

    mutations.delete.mockResolvedValue({
      success: false,
      message: 'Unable to delete',
    });

    fixture.detectChanges();

    const buttons = fixture.debugElement
      .queryAll(By.directive(ButtonComponent))
      .map((de) => de.componentInstance as ButtonComponent);

    buttons[1].clicked.emit();

    await fixture.whenStable();

    expect(mutations.delete).toHaveBeenCalledWith('1');
    expect(toast.error).toHaveBeenCalledWith('Unable to delete');
    expect(toast.success).not.toHaveBeenCalled();
  });

  it('closes the modal when Cancel is clicked', () => {
    component.selectedProductId.set('1');

    fixture.detectChanges();

    const buttons = fixture.debugElement
      .queryAll(By.directive(ButtonComponent))
      .map((de) => de.componentInstance as ButtonComponent);

    buttons[0].clicked.emit();

    expect(component.selectedProductId()).toBe('');
  });
});
