import { Routes } from '@angular/router';
import { PRODUCTS_ROUTES } from '../../features/products/routes';

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products',
  },
  {
    path: 'products',
    children: PRODUCTS_ROUTES,
  },
  {
    path: '**',
    redirectTo: 'products',
  },
];
