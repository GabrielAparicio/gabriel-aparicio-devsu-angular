import { Routes } from '@angular/router';
import { ProductListPage } from './pages/product-list-page/product-list.page';
import { CreateProductPage } from './pages/create-product-page/create-product.page';
import { EditProductPage } from './pages/edit-product-page/edit-product.page';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    component: ProductListPage,
  },
  {
    path: 'create',
    component: CreateProductPage,
  },
  {
    path: ':id/edit',
    component: EditProductPage,
  },
];
