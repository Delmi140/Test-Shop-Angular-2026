import { Routes } from '@angular/router';

export const routes: Routes = [

{
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'homme',
    loadComponent: () =>
      import('./pages/homme/homme.component').then(m => m.HommeComponent)
  },
  {
    path: 'femme',
    loadComponent: () =>
      import('./pages/femme/femme.component').then(m => m.FemmeComponent)
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products.component')
        .then(m => m.ProductsComponent)
  },
  {
    path: 'products/:gender',
    loadComponent: () =>
      import('./pages/products/products.component')
        .then(m => m.ProductsComponent)
  },
  {
    path: 'product/:slug/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail.component')
        .then(m => m.ProductDetailComponent)
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart/cart.component')
        .then(m => m.CartComponent)
  },
  {
    path: '**',
    redirectTo: 'home'
  }

];
