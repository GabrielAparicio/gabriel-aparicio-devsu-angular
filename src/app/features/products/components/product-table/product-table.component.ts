import { Component, input, inject, signal } from '@angular/core';
import { Product } from '../../domain/product.model';
import { ProductRowMenuComponent } from '../product-row-menu/product-row-menu.component';
import { Router } from '@angular/router';
import { ProductMutationsService } from '../../application/product-mutations.service';
import { ToastService } from '../../../../core/services/toast-service';
import { ModalComponent, ButtonComponent } from '../../../../shared/ui';

@Component({
  selector: 'app-product-table',
  imports: [ProductRowMenuComponent, ModalComponent, ButtonComponent],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.css',
})
export class ProductTableComponent {
  readonly products = input<Product[]>([]);
  readonly router = inject(Router);
  readonly productsMutationsService = inject(ProductMutationsService);
  readonly toastService = inject(ToastService);
  readonly selectedProductId = signal('');

  onEditHandler(productID: string) {
    this.router.navigate(['/products', productID, 'edit']);
  }

  onDeleteHandler(productID: string) {
    this.selectedProductId.set(productID);
  }

  closeModalHandler() {
    this.selectedProductId.set('');
  }

  async confirmDeleteHandler() {
    const result = await this.productsMutationsService.delete(this.selectedProductId());

    if (result.success) {
      this.toastService.success(result.message);
    } else {
      this.toastService.error(result.message);
    }
  }
}
