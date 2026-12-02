import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'product',
    pathMatch: 'full',
  },
  {
    path: 'product',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/product-index.page/product-index.page').then(
            (m) => m.ProductIndexPage,
          ),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/product-details.page/product-details.page').then(
            (m) => m.ProductDetailsPage,
          ),
      },
    ],
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart.page/cart.page').then(
        (m) => m.CartPage,
      ),
  },
];
