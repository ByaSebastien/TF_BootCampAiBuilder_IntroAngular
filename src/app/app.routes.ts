import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'product',
    pathMatch: 'full',
  },
  {
    path: 'product',
    loadComponent: () =>
      import('./pages/product-index.page/product-index.page')
        .then(m => m.ProductIndexPage)
  },
];
