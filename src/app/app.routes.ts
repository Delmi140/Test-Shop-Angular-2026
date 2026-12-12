import { Routes } from '@angular/router';
import { ConfirmationEmailComponent } from './pages/confirmation-email/confirmation-email.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PolitiqueCookiesComponent } from './pages/politique-cookies/politique-cookies.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { adminGuard } from './guards/admin.guard';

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
    path: 'panier/information-contact',
    loadComponent: () =>
      import('./pages/checkout-information/checkout-information.component')
        .then(m => m.CheckoutInformationComponent)
  },

  {
    path: 'panier/paiement',
    loadComponent: () =>
      import('./pages/paiement/paiement.component')
        .then(m => m.PaiementComponent)
  },
  {
    path: 'inscription',
    loadComponent: () =>
      import('./pages/inscription/inscription.component')
        .then(m => m.InscriptionComponent)
  },
  {
    path: 'connexion',
    loadComponent: () =>
      import('./pages/connexion/connexion.component')
        .then(m => m.ConnexionComponent)
  },

  {
    path: 'mon-compte',
    loadComponent: () =>
      import('./pages/mon-compte/mon-compte.component')
        .then(m => m.MonCompteComponent)
  },

  {
    path: 'mes-commandes',
    loadComponent: () =>
      import('./pages/mes-commandes/mes-commandes.component')
        .then(m => m.MesCommandesComponent)
  },

  {
    path: 'confirmation-email',
    component: ConfirmationEmailComponent
  },

  {
    path: 'mot-de-passe-oublie',
    loadComponent: () =>
      import('./pages/forgot-password/forgot-password.component')
        .then(m => m.ForgotPasswordComponent)
  },

  {
    path: 'reinitialiser-mot-de-passe',
    loadComponent: () =>
      import('./pages/reset-password/reset-password.component')
        .then(m => m.ResetPasswordComponent)
  },
  {
    path: 'livraison-paiement',
    loadComponent: () =>
      import('./pages/delivery-payment/delivery-payment.component')
        .then(m => m.DeliveryPaymentComponent)
  },
  {
    path: 'politique-de-retour',
    loadComponent: () =>
      import('./pages/return-policy/return-policy.component')
        .then(m => m.ReturnPolicyComponent)
  },
  {
    path: 'conditions-generales',
    loadComponent: () =>
      import('./pages/terms-conditions/terms-conditions.component')
        .then(m => m.TermsConditionsComponent)
  },
  {
    path: 'confidentialite',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy.component')
        .then(m => m.PrivacyPolicyComponent)
  },
  {
    path: 'mentions-legales',
    loadComponent: () =>
      import('./pages/legal-notice/legal-notice.component')
        .then(m => m.LegalNoticeComponent)
  },
  {
    path: 'programme-fidelite',
    loadComponent: () =>
      import('./pages/loyalty-program/loyalty-program.component')
        .then(m => m.LoyaltyProgramComponent)
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
     path: 'politique-cookies', component: PolitiqueCookiesComponent 
  },
  { 
    path: 'admin/connexion', component: AdminLoginComponent 
  },
  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },
  {
    path: '**',
    redirectTo: 'home'
  }

];
